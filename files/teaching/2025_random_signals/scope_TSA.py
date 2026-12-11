import serial
import plotly.graph_objects as go
from dash import Dash, html, dcc, callback, Output, Input, State, ctx, callback_context, exceptions
import threading, re
import numpy as np
import scipy.signal as signal

comPort='COM7'
baudrate=115200
nbPoints=128

def estimateur_welch(x, window, M, Noverlap, nfft):
    return [],[]

def histo(x,N=None,M=None):
    return [], [], 0

def detection(x):
    return [],[]


global lock
isRunning = True
lock = threading.Lock()

class DataReader(threading.Thread):

    stop_thread = threading.Event()

    def __init__(self, dimension, regex, depth = 1000):
        threading.Thread.__init__(self)                     # Call constructor of parent
        self.data_buff_size = depth                         # Buffer size
        self.dimension = dimension
        self.regex = regex
        self.data = np.zeros((self.data_buff_size, self.dimension))   # Data buffer

    def run(self):
        while not self.stop_thread.is_set() :
            data = self.read()                          # Read incoming data
            if len(data):
                if self.dimension>1:
                    if re.match(self.regex, data) != None:
                        try:
                            values = re.match(self.regex, data).group(1).split(';')
                            if (len(values) == self.dimension):
                                values = [float(i) for i in values]
                            else:
                                raise Exception("Bad input length")
                        except Exception as e:
                            print("Data input error")
                            print(e)
                        else:
                            lock.acquire()
                            self.data = np.roll(self.data, -1, axis=0)
                            self.data[-1, :] = np.array(values).T
                            lock.release()
                    else:
                        print('Data input does not match regex')
                else:
                    lock.acquire()
                    self.data = data.T
                    lock.release()
        self.close()

    def stop(self):
        self.stop_thread.set()
        self.join()

class DataReaderUdp(DataReader):

    def __init__(self, port, dimension, regex, depth = 1000):
        super(DataReaderUdp, self).__init__(dimension, regex, depth)
        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        self.sock.bind(('', port))
        self.sock.settimeout(1.0)
        print('Socket bound on port {}'.format(port))
        self.start()

    def read(self):
        try:
            data = self.sock.recv(1024).decode('utf-8')
        except socket.timeout:
            data = ''
        return data

    def close(self):
        print('Socket closed')
        self.sock.close()

class DataReaderSerial(DataReader):

    def __init__(self, port, baudrate, dimension, regex, depth = 1000):
        super(DataReaderSerial, self).__init__(dimension, regex, depth)
        self.ser = serial.Serial(port, baudrate)  # open serial port
        print('Serial port {} opened'.format(port))
        self.buf = bytearray()
        self.start()

    def readline(self):
        i = self.buf.find(b"\n")
        if i >= 0:
            r = self.buf[:i+1]
            self.buf = self.buf[i+1:]
            return r.decode('utf-8')
        while True:
            i = max(1, min(2048, self.ser.in_waiting))
            data = self.ser.read(i)
            i = data.find(b"\n")
            if i >= 0:
                r = self.buf + data[:i+1]
                self.buf[0:] = data[i+1:]
                return r.decode('utf-8')
            else:
                self.buf.extend(data)

    def read(self):
        x=[]
        y=[]
        self.ser.reset_input_buffer()
        l=self.ser.readline().decode('utf-8').replace('\r\n','').split(';')
        while l[0]!='0':
            l=self.ser.readline().decode('utf-8').replace('\r\n','').split(';')
        while l[0]!='':
            x.append(int(l[0]))
            y.append(float(l[1]))
            l=self.ser.readline().decode('utf-8').replace('\r\n','').split(';')
        return np.array([x,y])

    def close(self):
        print('Serial closed')
        self.ser.close()

fig=go.Figure()
fig.add_trace(
    go.Scatter(
        x=[],
        y=[],
        mode="lines",
        line=go.scatter.Line(color="gray"),
        showlegend=False)
)
fig_ddp=go.Figure()
fig_ddp.add_trace(
    go.Bar(
        x=[],
        y=[])
)
fig_dsp=go.Figure()
fig_dsp.add_trace(
    go.Scatter(
        x=[],
        y=[],
        mode="lines",
        line=go.scatter.Line(color="gray"),
        showlegend=False)
)

fig_det=go.Figure()
fig_det.add_trace(
    go.Scatter(
        x=[],
        y=[],
        mode="lines",
        line=go.scatter.Line(color="gray"),
        showlegend=False)
)
external_stylesheets = ['https://codepen.io/chriddyp/pen/bWLwgP.css']
app = Dash(__name__, external_stylesheets=external_stylesheets) 
app.layout = html.Div(
    html.Div([
        html.H4('Serial Oscilloscope'),
        html.Div(id='live-update-text'),
        html.Div([ #smaller now moved up beside the first block
            html.Div([
                html.Div([
                    html.H3('Signal Temporel'),dcc.Graph(id='live-update-graph',
                    figure=fig)
                    ], className="one-half column"),
                html.Div([
                    html.H3('DDP Estimée'),dcc.Graph(id='ddp-graph',
                    figure=fig_ddp)
                    ], className="one-half column")],
                className="row"),
            html.Div([
                html.Div([
                    html.H3('DSP Estimée'),dcc.Graph(id='dsp-graph',
                    figure=fig_dsp)
                    ], className="one-half column"),
                html.Div([
                    html.H3('Détection'),dcc.Graph(id='det-graph',
                    figure=fig_det)
                    ], className="one-half column")],
                className="row")
        ]), #notice style variable which wants a dict of CSS
        html.Br(),
        html.Button("Stop", id='run', n_clicks=0),
        html.Button("Save", id='save-button'),
        
        html.Br(),
        dcc.Interval(
            id='interval-component',
            interval=200, # in milliseconds
            n_intervals=0
        ),
        dcc.Download(id="download-component"),
        dcc.Store(id="current-data",data={'isRunning':isRunning,'signal':[]})
    ])
)

@callback(
        [Output('live-update-graph','figure'),Output('live-update-text','children'),
         Output('current-data', 'data'),Output('ddp-graph','figure'),Output('dsp-graph','figure'),Output('det-graph','figure')],
              [Input('interval-component', 'n_intervals')], [State('current-data', 'data')])
def update_graph_live(n, data):
    if isRunning:
        lock.acquire()
        if data_reader.data.shape[1]==2 and data_reader.data.shape[0]==data_reader.data_buff_size and data_reader.dimension==1:
            x = data_reader.data[:, 0]
            y = data_reader.data[:, 1]  
            data['signal']= [*data['signal'], *y]      
            x=[i/len(x) for i in x]
            fig.data[0].x=tuple(x)
            fig.data[0].y=tuple(y)
            fig.update_xaxes(title_text="Abscisses")
            fig.update_yaxes(title_text="Ordonnées")
            hist, centers, _ = histo(data['signal'])
            fig_ddp.data[0].x=tuple(centers)
            fig_ddp.data[0].y=tuple(hist)
            fig_ddp.update_xaxes(title_text="valeurs signal")
            fig_ddp.update_yaxes(title_text="DDP")
            M=int(0.1*len(data['signal']))
            DSP_est,f=estimateur_welch(data['signal'], 'hann', M, M//2,  2**int(np.ceil(np.log2(M))))
            fig_dsp.data[0].x=tuple(f)
            fig_dsp.data[0].y=tuple(DSP_est)
            fig_dsp.update_xaxes(title_text="freq reduite (f)")
            fig_dsp.update_yaxes(title_text="DSP (dB)")
            s_det,t=detection(y)
            fig_det.data[0].x=tuple(t)
            fig_det.data[0].y=tuple(s_det)
            fig_det.update_xaxes(title_text="temps")
            fig_det.update_yaxes(title_text="Detection")
        lock.release()
    return fig,"mes Infos", data, fig_ddp, fig_dsp, fig_det

@callback([Output('run','children'),Output('interval-component','interval')], Input('run', 'n_clicks'))
def on_click(n):
    if n%2==1:
        isRunning = False
        name="Run"
        interval=60*1000
    else:
        isRunning = True
        name="Stop"
        interval=200
    return name, interval

@callback(
    Output("download-component", "data"),
    Input("save-button", "n_clicks"),
    State("current-data", "data"),
    prevent_initial_call=True,
)
def download_report(_, data):
    print('Saving')
    isRunning=False
    downloadData=dict(content='\n'.join(['{:.6f}'.format(x) for x in data['signal']]), filename="my-signal.txt")
    isRunning = True
    return downloadData

if __name__ == '__main__':
    data_reader = DataReaderSerial(comPort, baudrate, 1, "(.+)", nbPoints)
    try:
        app.run_server(debug=True, use_reloader=False)
    except exceptions.ObsoleteAttributeException:
        app.run(debug=True, use_reloader=False)
    data_reader.stop()
    data_reader.close()