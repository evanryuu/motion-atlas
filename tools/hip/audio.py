import numpy as np,wave
f=44100
v=np.zeros(f*185)
def tone(t,h,d=.32,vol=.17):
 x=np.arange(round(d*f))/f
 sound=(np.sin(x*h*2*np.pi)+.23*np.sin(x*h*4*np.pi))*np.sin(np.pi*x/d)**.45*np.exp(-6*x)
 v[round(t*f):round(t*f)+len(x)]+=sound*vol
for t,p,n,d in [(14,4,4,.57),(36,6,3,.57),(70,5,5,.56),(102,5,5,.56),(136,6,6,.63)]:
 for i in range(3):tone(t-3+i,493,.13,.08)
 for i in range(n):
  tone(t+p*i,784)
  tone(t+p*(i+d),392,.43,.215)
 tone(t+p*n,622,.23)
 tone(t+p*n+.27,880,.32)
with wave.open('bell.wav','wb') as w:
 w.setparams((1,2,f,len(v),'NONE','NONE'));w.writeframes((v*32766).astype('<i2').tobytes())
