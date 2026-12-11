# Objet du script :
# Exemple de configuration d'un ADC pour numériser une tension d'entrée variable puis calcul de FFT.

from pyb import Pin, ADC, LED, Timer, udelay  # pour gérer les GPIO
from ulab import numpy as np
from ulab import utils as utils
import array
#####################
##  ADC PARAMETERS ##
#####################
# Tension de référence / étendue de mesure de l'ADC : +3.3V
varef = 3.3
# Résolution de l'ADC 12 bits = 2^12 = 4096 (mini = 0, maxi = 4095)
RESOLUTION = 4096# sur 8 bits, 4096 sur 12 bits
# Quantum de l'ADC
quantum = varef / (RESOLUTION - 1)
# Initialisation de l'ADC sur la broche A0
my_ADC = ADC(Pin(Pin.board.A0))
led= LED(1)
# Initialisations pour calcul de la moyenne
Nb_Measures = 1
Inv_Nb_Measurements = 1 / Nb_Measures
####################
## FFT PARAMETERS ##
####################
SAMPLES = 128
Nu_e = 26000 #80000
buf = array.array('H', (0 for i in range(SAMPLES)))
timer = Timer(4,freq=Nu_e)
while True:  # Boucle "infinie" (sans clause sortie)
        led.on()
        my_ADC.read_timed(buf,timer)
        led.off()
        Input = utils.from_uint16_buffer(buf)*quantum
        for i in range(len(Input)):
                print(str(i)+';'+str(Input[i]))
        print("\n\n")

