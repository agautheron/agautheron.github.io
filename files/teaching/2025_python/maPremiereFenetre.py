from PyQt5.QtCore import *
from PyQt5.QtGui import *
from PyQt5.QtWidgets import *

class MaFenetre(QMainWindow): 
    def __init__(self): 
        super().__init__() 
        self.setWindowTitle('Pyqt') 
        self.resize(250, 250)

def main():
    app = QApplication([])
    win = MaFenetre()
    win.show()
    app.exec()

if __name__ == "__main__":
    main()