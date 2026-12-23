# Simple, large diagrams for the Autopilot pages
import sys
OUT=sys.argv[1]
NAVY='#0f2a44'; BLUE='#2b6cb0'; GRAY='#5b6b7b'; ORANGE='#c05621'; MIST='#ebf4ff'
def svg(w,h,title,body):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" font-family="Archivo, Helvetica, Arial, sans-serif">
<title>{title}</title>
<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{BLUE}"/></marker>
<marker id="o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{ORANGE}"/></marker>
<path id="plane" d="M22 0L8-3L4-18H-2L0-3H-12L-16-9H-19L-17 0L-19 9H-16L-12 3H0L-2 18H4L8 3Z"/></defs>
<rect width="{w}" height="{h}" fill="#fff"/>
{body}
</svg>
'''
def box(x,y,w,h,title,sub=None,dark=False):
    f,st,tc,sc=(NAVY,NAVY,'#fff','#c9d6e3') if dark else ('#fff',BLUE,NAVY,GRAY)
    cy=y+h/2
    s=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{f}" stroke="{st}" stroke-width="3"/>'
    if sub:
        s+=f'<text x="{x+w/2}" y="{cy-6}" font-size="28" font-weight="600" fill="{tc}" text-anchor="middle">{title}</text>'
        s+=f'<text x="{x+w/2}" y="{cy+26}" font-size="22" fill="{sc}" text-anchor="middle">{sub}</text>'
    else:
        s+=f'<text x="{x+w/2}" y="{cy+10}" font-size="28" font-weight="600" fill="{tc}" text-anchor="middle">{title}</text>'
    return s
def arrow(d,color='a',dash=False,both=False):
    c=BLUE if color=='a' else ORANGE
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="4"{" stroke-dasharray=\"10 8\"" if dash else ""}{f" marker-start=\"url(#{color})\"" if both else ""} marker-end="url(#{color})"/>'
def label(x,y,t,anchor='middle',color=GRAY,size=22,weight=400):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}">{t}</text>'

D={}
SKY='<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd7f2"/><stop offset="1" stop-color="#eef5fc"/></linearGradient>'
GND='<linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0c3"/><stop offset="1" stop-color="#a9c79a"/></linearGradient>'
MAPBG='<pattern id="fields" width="160" height="120" patternUnits="userSpaceOnUse"><rect width="160" height="120" fill="#dfeccf"/><rect x="6" y="6" width="70" height="50" rx="6" fill="#d3e5bf"/><rect x="84" y="10" width="68" height="44" rx="6" fill="#e8f1d9"/><rect x="10" y="64" width="60" height="48" rx="6" fill="#e6efd6"/><rect x="78" y="62" width="76" height="52" rx="6" fill="#cfe2b8"/></pattern>'
def sky(w,h,gy):
    return f'<defs>{SKY}{GND}</defs><rect width="{w}" height="{gy}" fill="url(#sky)"/><rect y="{gy}" width="{w}" height="{h-gy}" fill="url(#gnd)"/>'+ \
      f'<path d="M0 {gy}Q120 {gy-26} 240 {gy}T480 {gy}T720 {gy}T960 {gy}" fill="#b7d0a7" opacity=".7"/>'
def mapbg(w,h):
    return f'<defs>{MAPBG}</defs><rect width="{w}" height="{h}" fill="url(#fields)"/>'+ \
      f'<path d="M-10 {h*0.8}C{w*0.25} {h*0.7} {w*0.35} {h*0.95} {w*0.6} {h*0.85}S{w*0.9} {h*0.6} {w+10} {h*0.7}" fill="none" stroke="#9cc3e6" stroke-width="14"/>'+ \
      f'<path d="M{w*0.15} -10L{w*0.3} {h+10}" stroke="#f4ecd6" stroke-width="8"/>'
# ATS
D['ats']=svg(800,420,'ATS: Ground Control sends the vehicle position to the ground modem, the modem turns the antenna rotator, the rotator reports its heading back',
  box(30,30,300,110,'Vehicle',dark=True)+arrow('M330 85H462')+label(396,70,'position')+
  box(470,30,300,110,'Ground Control','ATS plugin')+
  arrow('M620 140V262')+label(636,206,'position, mode','start')+
  box(470,270,300,120,'Ground modem','computes the angles')+
  arrow('M470 300H338')+label(404,286,'drive')+
  box(30,270,300,120,'Antenna rotator',dark=True)+
  arrow('M330 368H462','o')+label(396,412,'heading','middle',ORANGE))
# Swarm
D['swarm']=svg(800,420,'Swarm, top view: the slave holds its slot, dx along and dy across the master track',
  f'<path d="M40 110H770" stroke="{NAVY}" stroke-width="3" stroke-dasharray="12 9" fill="none"/>'+
  f'<use href="#plane" transform="translate(560 110) scale(2.2)" fill="{NAVY}"/>'+label(560,180,'Master',color=NAVY,size=28,weight=600)+
  arrow('M550 50H316',both=True)+f'<path d="M310 38V62M560 38V62" stroke="{BLUE}" stroke-width="3"/>'+label(435,38,'dx',color=BLUE,size=26,weight=600)+
  arrow('M310 116V262',both=True)+label(330,200,'dy','start',BLUE,26,600)+
  f'<circle cx="310" cy="300" r="40" fill="{MIST}" stroke="{BLUE}" stroke-width="3" stroke-dasharray="7 6"/>'+
  f'<use href="#plane" transform="translate(310 300) scale(1.5)" fill="none" stroke="{BLUE}" stroke-width="1.5"/>'+label(380,308,'Slot','start',BLUE,28,600)+
  f'<use href="#plane" transform="translate(130 335) rotate(-18) scale(2)" fill="{ORANGE}"/>'+label(130,395,'Slave',color=ORANGE,size=28,weight=600)+
  arrow('M175 322L262 306','o'))
# Script
D['script']=svg(800,470,'Script: Ground Control uploads it to the node; events call its handlers; the handlers set values, send to ports and print',
  box(250,20,300,100,'Ground Control','compiles C++')+arrow('M400 120V192')+label(416,164,'upload','start')+
  f'<rect x="20" y="200" width="220" height="250" rx="14" fill="#fff" stroke="{BLUE}" stroke-width="3"/>'+
  label(130,240,'Events',color=NAVY,size=26,weight=600)+
  ''.join(label(130,290+i*42,t,size=23) for i,t in enumerate(['timer','value changed','port data','command']))+
  arrow('M240 325H292')+
  box(300,200,200,250,'Script','handlers',dark=True)+
  arrow('M500 325H552')+
  f'<rect x="560" y="200" width="220" height="250" rx="14" fill="#fff" stroke="{BLUE}" stroke-width="3"/>'+
  label(670,240,'Actions',color=NAVY,size=26,weight=600)+
  ''.join(label(670,300+i*48,t,size=23) for i,t in enumerate(['set values','send to ports','print'])))
# Controls
def lab(x,y,t,c):
    return f'<circle cx="{x}" cy="{y}" r="20" fill="#fff" stroke="{c}" stroke-width="3"/>'+label(x,y+9,t,color=c,size=28,weight=700)
D['controls']=svg(800,440,'Controls mixer, elevons: the left servo gets aileron plus elevator, the right servo gets elevator minus aileron',
  box(20,50,230,100,'Aileron','ctr.att.ail',dark=True)+box(20,260,230,100,'Elevator','ctr.att.elv',dark=True)+
  box(550,50,230,100,'Left servo','channel 1')+box(550,260,230,100,'Right servo','channel 2')+
  arrow('M250 100H542')+arrow('M250 110L542 290')+arrow('M250 300L542 120')+arrow('M250 310H542')+
  lab(400,100,'+',BLUE)+lab(320,153,'−',ORANGE)+lab(320,257,'+',BLUE)+lab(400,310,'+',BLUE)+
  label(400,420,'Each channel: sum → zero → limits → PWM 1000…2000 µs',size=22))
# Identity
D['identity']=svg(800,400,'Identity: each unit answers with its own squawk; a ground modem passes them to Ground Control',
  box(20,30,250,110,'FALCON','squawk 1A2B',dark=True)+box(20,240,250,110,'HAWK-2','squawk 3C4D',dark=True)+
  arrow('M270 85C330 85 330 175 382 175')+arrow('M270 295C330 295 330 205 382 205')+label(300,198,'radio','start')+
  box(390,135,180,110,'Ground','modem')+arrow('M570 190H612')+
  box(620,135,160,110,'Ground','Control'))
# Telemetry
D['telemetry']=svg(800,400,'Telemetry: the selected vehicle sends the full stream, the others only a short XPDR packet once a second',
  box(20,30,250,110,'FALCON','selected',dark=True)+box(20,250,250,110,'HAWK-2','not selected',dark=True)+
  box(530,140,250,120,'Ground','Control')+
  f'<path d="M270 85C400 85 400 175 522 175" fill="none" stroke="{BLUE}" stroke-width="7" marker-end="url(#a)"/>'+
  label(380,70,'full stream, 10 Hz',color=BLUE,size=24,weight=600)+
  arrow('M270 305C400 305 400 225 522 225',dash=True)+
  label(410,340,'XPDR, once a second',size=24)+
  label(410,368,'position, speed, mode',size=20))
D['telemetry-data']=svg(800,330,'What the stream carries: a dataset, extra groups, aux values and the values added by sync, up to 240 fields',
  ''.join(f'<rect x="{x}" y="40" width="{w}" height="120" rx="12" fill="{f}" stroke="{BLUE}" stroke-width="3"/>'+label(x+w/2,92,t,color=tc,size=26,weight=600)+label(x+w/2,126,st,color=sc,size=20)
    for x,w,t,st,f,tc,sc in [(20,300,'Dataset','minimal, normal…',NAVY,'#fff','#c9d6e3'),(320,190,'Groups','usr, cam, ats…','#fff',NAVY,GRAY),(510,130,'aux','up to 24','#fff',NAVY,GRAY),(640,140,'sync','changed',MIST,NAVY,GRAY)])+
  f'<path d="M20 200H780" stroke="{GRAY}" stroke-width="2"/><path d="M20 188V212M780 188V212" stroke="{GRAY}" stroke-width="2"/>'+
  label(400,240,'up to 240 fields',color=NAVY,size=24,weight=600)+
  label(400,290,'Each packet: only the changed values + one more in turn',size=22))
# VCP
D['vcp']=svg(800,420,'VCP: a device on a serial or CAN port; the port has an id; protocols, scripts and Ground Control read and write it by the id',
  box(20,150,200,110,'Device','RS232, CAN…',dark=True)+arrow('M220 205H272',both=True)+
  box(280,150,200,110,'VCP port','id 3')+
  arrow('M480 190L572 90',both=True)+arrow('M480 205H572',both=True)+arrow('M480 220L572 320',both=True)+
  box(580,40,200,90,'Protocol')+box(580,160,200,90,'Script')+box(580,280,200,90,'Ground','Control')+
  label(400,400,'NODE: this node only.   LAN: the whole vehicle.',size=22))
# Protocols
D['protocols']=svg(800,300,'Protocols: a device talks over a VCP port; the protocol turns its messages into Mandala values and back; the port and the protocol may be on different nodes',
  box(10,50,170,110,'Device','servo, engine',dark=True)+arrow('M188 105H222',both=True)+
  box(230,50,150,110,'VCP port','id 2')+arrow('M388 105H442',both=True)+
  box(450,50,150,110,'Protocol')+arrow('M608 105H662',both=True)+
  box(670,50,120,110,'Mandala',dark=True)+
  label(400,230,'Port and protocol on one node: NODE',size=22)+
  label(400,266,'on different nodes: LAN',size=22))
# INS
D['ins']=svg(800,520,'INS: the sensors feed one EKF at 100 Hz; it gives attitude, position, velocity and wind',
  ''.join(box(20,30+i*78,200,64,t) for i,t in enumerate(['IMU','GPS','Baro','Mag','Airspeed','Range']))+
  ''.join(arrow(f'M220 {62+i*78}C260 {62+i*78} 260 {200+i*24} 292 {200+i*24}') for i in range(6))+
  box(300,150,200,220,'EKF','100 Hz',dark=True)+
  ''.join(box(580,50+i*110,200,74,t) for i,t in enumerate(['Attitude','Position','Velocity','Wind']))+
  ''.join(arrow(f'M500 {205+i*36}C540 {205+i*36} 540 {87+i*110} 572 {87+i*110}') for i in range(4))+
  label(400,500,'est.att  ·  est.pos  ·  est.lpos',color=NAVY,size=24,weight=600))
D['ins-gps']=svg(800,340,'INS without GPS: in the air the position is kept by airspeed and the wind estimate; GPS back resets it',
  box(20,70,290,130,'GPS + IMU','normal',dark=True)+box(490,70,290,130,'Airspeed + wind','dead reckoning')+
  arrow('M310 110H482',color='o')+label(400,95,'GPS lost',color=ORANGE,size=24,weight=600)+
  arrow('M490 160H318')+label(400,190,'GPS back',color=BLUE,size=24,weight=600)+
  label(400,270,'Only in the air: the wind is learned while GPS works',size=22)+
  label(400,305,'The position error grows with time',size=22))
# side view aircraft, nose to the right
SIDE='<defs><g id="side"><path d="M-30 -3H16Q30 0 16 6H-26Z"/><path d="M-30 -3L-38 -20H-30L-20 -3Z"/><rect x="-6" y="-1" width="16" height="4" rx="2" opacity=".55"/></g></defs>'
def side(x,y,a=0,c=NAVY): return f'<use href="#side" fill="{c}" transform="translate({x} {y}) rotate({a}) scale(1.3)"/>'
def stage(x,y,t,s,c=NAVY): return label(x,y,t,color=c,size=26,weight=700)+label(x,y+28,s,size=20)
D['takeoff']=svg(800,400,'Runway takeoff: READY, START the engine, RUN to the takeoff speed, LIFTOFF, CLIMB to the safe altitude, then WPT',
  sky(800,400,300)+SIDE+f'<path d="M10 300H560" stroke="{GRAY}" stroke-width="8" stroke-linecap="round"/>'+
  f'<path d="M560 300Q650 300 780 120" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  side(70,286)+side(220,286)+side(380,286)+side(585,280,-22)+side(725,175,-45)+
  stage(70,345,'READY','brake on')+stage(220,345,'START','engine up')+stage(380,345,'RUN','to speed')+
  stage(560,220,'LIFTOFF','pitch up')+stage(640,80,'CLIMB','to altitude')+
  arrow('M130 250H160')+arrow('M280 250H320')+
  label(145,230,'NEXT',color=ORANGE,size=20,weight=700)+label(300,230,'NEXT',color=ORANGE,size=20,weight=700))
D['takeoff-modes']=svg(800,360,'Three takeoff types: from a runway, from a catapult, vertical',
  SIDE+
  f'<path d="M20 250H250" stroke="{GRAY}" stroke-width="8" stroke-linecap="round"/><path d="M170 250Q215 250 245 170" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+side(80,236)+
  f'<path d="M290 260L430 200" stroke="{GRAY}" stroke-width="10" stroke-linecap="round"/><path d="M440 196Q490 175 520 130" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+side(400,206,-23)+
  f'<path d="M580 250H760" stroke="{GRAY}" stroke-width="8" stroke-linecap="round"/><path d="M670 200V90" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#a)"/>'+f'<g fill="{NAVY}"><rect x="640" y="226" width="60" height="18" rx="8"/><rect x="616" y="214" width="44" height="6" rx="3"/><rect x="680" y="214" width="44" height="6" rx="3"/><rect x="636" y="214" width="5" height="14"/><rect x="699" y="214" width="5" height="14"/></g>'+
  stage(135,300,'runway','speed, then lift off')+stage(405,300,'launcher','push, then climb')+stage(670,300,'helipad','straight up'))
# Shiva modes
D['shiva']=svg(800,440,'Shiva modes: TAXI, TAKEOFF, WPT and LANDING for an automatic flight; STBY to wait; UAV, RPV and EMG to fly by hand',
  box(20,30,160,90,'TAXI','ground')+box(220,30,160,90,'TAKEOFF')+box(420,30,160,90,'WPT','mission')+box(620,30,160,90,'LANDING')+
  arrow('M180 75H212')+arrow('M380 75H412')+arrow('M580 75H612')+label(600,145,'mission end',size=20)+
  box(420,190,160,90,'STBY','circle')+arrow('M485 120V182',both=True)+
  box(220,190,160,90,'UAV','heading')+arrow('M300 190L430 124',dash=True)+
  box(20,330,160,90,'EMG','sticks',dark=True)+box(220,330,160,90,'RPV','angles',dark=True)+
  arrow('M180 375H212')+arrow('M300 330V288')+
  label(600,365,'dark: by hand',anchor='start',size=22)+label(600,400,'dashed: waypoint',anchor='start',size=22))
D['shiva-loop']=svg(800,320,'Shiva in the loop: INS gives the state, the procedure sets the targets, the regulators move the controls, 100 times a second',
  box(250,20,300,80,'Ground Control','mode, commands')+
  box(20,190,160,100,'INS','state')+f'<rect x="250" y="170" width="300" height="140" rx="14" fill="{NAVY}"/>'+
  label(400,215,'Shiva',color='#fff',size=28,weight=700)+label(400,252,'procedure',color='#c9d6e3',size=22)+label(400,286,'↓ regulators',color='#c9d6e3',size=22)+
  box(620,190,160,100,'Controls','servos')+
  arrow('M180 240H242')+arrow('M550 240H612')+arrow('M400 100V162'))
# EMG
D['emg']=svg(800,400,'EMG: the sticks go straight to the controls, no regulators',
  ''.join(box(40,20+i*95,220,75,t,s)+arrow(f'M260 {57+i*95}H532')+box(540,20+i*95,220,75,o,dark=True)
    for i,(t,s,o) in enumerate([('roll','cmd.rc.roll','aileron'),('pitch','cmd.rc.pitch','elevator'),('throttle','cmd.rc.thr','throttle'),('yaw','cmd.rc.yaw','rudder')])))
D['rpv']=svg(800,330,'RPV: the stick sets the bank or pitch angle, the regulator holds it',
  ''.join(box(20,30+i*150,170,90,t,'stick')+arrow(f'M190 {75+i*150}H232')+box(240,30+i*150,180,90,a,'angle')+arrow(f'M420 {75+i*150}H462')+
    box(470,30+i*150,140,90,'reg','',dark=True)+arrow(f'M610 {75+i*150}H652')+box(660,30+i*150,120,90,o)
    for i,(t,a,o) in enumerate([('roll','bank','ail'),('pitch','pitch','elv')]))+
  label(400,312,'Throttle and rudder: straight, as in EMG',size=22))
# Landing
D['landing']=svg(800,400,'Runway landing, top view: the vehicle circles at the approach start, flies the approach line and lands on the runway',
  f'<circle cx="170" cy="200" r="120" fill="{MIST}" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  f'<path d="M170 80H470" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#a)"/>'+
  f'<rect x="480" y="62" width="300" height="36" rx="6" fill="{GRAY}"/><path d="M500 80H760" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>'+
  label(170,210,'TA',color=NAVY,size=28,weight=700)+label(170,240,'circle',size=20)+
  label(330,60,'APP, FINAL',color=NAVY,size=24,weight=600)+label(630,135,'runway',color=NAVY,size=24,weight=600)+
  label(330,118,'approach',size=20)+
  f'<use href="#plane" fill="{ORANGE}" transform="translate(57 230) rotate(-80) scale(1.6)"/>'+
  label(480,250,'The circle and the approach',anchor='start',size=22)+label(480,282,'grow or shrink to come',anchor='start',size=22)+label(480,314,'in at the right height',anchor='start',size=22))
D['landing-profile']=svg(800,360,'Runway landing, side view: approach, final, flare, touchdown and run',
  sky(800,360,290)+SIDE+f'<path d="M20 60L420 230Q480 268 540 280H780" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  f'<path d="M380 290H790" stroke="{GRAY}" stroke-width="8" stroke-linecap="round"/>'+
  side(150,112,23)+side(470,258,8)+side(690,276)+
  stage(110,175,'APP','')+stage(300,225,'FINAL','')+stage(515,212,'FLARE','')+stage(620,240,'TOUCH','')+stage(735,240,'RUN','')+
  label(20,330,'Flare at flare.alt, wheels at touch.alt',anchor='start',size=20))
# ---------- scenes: pictures of the flight ----------
def front(x,y,a=0,c=NAVY,s=1):
    return (f'<g transform="translate({x} {y}) rotate({a}) scale({s})" fill="{c}">'
      '<rect x="-110" y="-4" width="220" height="9" rx="4.5"/><circle r="15"/>'
      '<rect x="-3" y="-48" width="6" height="40" rx="3"/><rect x="-36" y="-30" width="72" height="6" rx="3"/></g>')
def stick(x,y,a=0):
    return (f'<g transform="translate({x} {y})"><rect x="-40" y="10" width="80" height="26" rx="8" fill="{GRAY}"/>'
      f'<g transform="rotate({a})"><rect x="-5" y="-62" width="10" height="72" rx="5" fill="{NAVY}"/><circle cy="-66" r="15" fill="{ORANGE}"/></g></g>')
def tag(x,y,t,anchor='middle',c=NAVY,size=22):
    wd=len(t)*size*0.56+24; x0=x-wd/2 if anchor=='middle' else (x if anchor=='start' else x-wd)
    return f'<rect x="{x0}" y="{y-size-6}" width="{wd}" height="{size+16}" rx="8" fill="#ffffffd9"/>'+label(x0+wd/2,y,t,color=c,size=size,weight=600)
D['emg-scene']=svg(800,400,'EMG: the stick moves the ailerons, the vehicle rolls; let the stick go and nothing levels the vehicle',
  sky(800,400,300)+stick(110,250,18)+arrow('M190 200H250')+front(470,170,28)+
  f'<path d="M360 80A150 150 0 0 1 590 80" fill="none" stroke="{ORANGE}" stroke-width="5" marker-end="url(#o)"/>'+
  tag(110,370,'stick right')+tag(470,370,'rolls while the stick is held')+tag(690,60,'no levelling',c=ORANGE))
D['rpv-scene']=svg(800,400,'RPV: half a stick gives half of the largest bank; let the stick go and the vehicle levels itself',
  sky(800,400,300)+f'<path d="M400 20V380" stroke="#fff" stroke-width="4" stroke-dasharray="6 8"/>'+
  stick(80,250,12)+front(270,160,15,s=0.8)+ 
  f'<path d="M270 160L370 160" stroke="{GRAY}" stroke-width="2" stroke-dasharray="6 6"/><path d="M350 160A80 80 0 0 1 347 181" fill="none" stroke="{ORANGE}" stroke-width="4"/>'+
  label(385,200,'15°',color=ORANGE,size=24,weight=700)+
  stick(480,250,0)+front(660,160,0,s=0.8)+
  tag(200,370,'half stick: half bank')+tag(600,370,'stick free: level'))
D['uav-scene']=svg(800,400,'UAV, top view: the vehicle flies the set heading; a new heading turns it on a smooth arc',
  mapbg(800,400)+f'<path d="M80 360L250 160A120 120 0 0 1 430 140L700 300" fill="none" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  f'<path d="M250 160L360 30" stroke="{GRAY}" stroke-width="3" stroke-dasharray="6 8"/>'+
  f'<use href="#plane" fill="{ORANGE}" transform="translate(560 222) rotate(30) scale(2)"/>'+
  tag(140,250,'heading 40°',anchor='start')+tag(520,330,'new heading 120°',anchor='start',c=ORANGE)+tag(380,50,'old heading',c=GRAY,size=20))
WPTS=[(90,330),(250,110),(500,90),(640,300)]
D['wpt-scene']=svg(800,400,'WPT, top view: the route of the mission with its waypoints; a point of interest is circled on the way',
  mapbg(800,400)+f'<path d="M90 330L250 110L500 90L640 300L740 340" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".7"/>'+
  f'<path d="M90 330L250 110L500 90L640 300" fill="none" stroke="{BLUE}" stroke-width="5" stroke-linejoin="round"/>'+
  f'<path d="M640 300L740 340" stroke="{ORANGE}" stroke-width="5" stroke-dasharray="10 8" marker-end="url(#o)"/>'+
  f'<circle cx="380" cy="230" r="60" fill="none" stroke="{ORANGE}" stroke-width="4" stroke-dasharray="8 8"/><circle cx="380" cy="230" r="9" fill="{ORANGE}"/>'+
  ''.join(f'<path d="M{x} {y}v-40" stroke="{NAVY}" stroke-width="4"/><path d="M{x} {y-40}h30l-8 10 8 10h-30z" fill="{NAVY}"/>'+label(x+13,y-24,str(i+1),color='#fff',size=16,weight=700) for i,(x,y) in enumerate(WPTS))+
  f'<use href="#plane" fill="{ORANGE}" transform="translate(370 100) rotate(-5) scale(1.8)"/>'+
  tag(380,320,'POI: orbits, time')+tag(700,385,'LANDING',c=ORANGE))
D['wpt-alt']=svg(800,330,'Altitude along the mission: an altitude action at a point; with smooth on, the altitude changes along the whole leg',
  f'<path d="M60 280H770" stroke="{GRAY}" stroke-width="3"/>'+
  f'<path d="M80 230L300 110L520 110L540 180L740 180" fill="none" stroke="{BLUE}" stroke-width="5"/>'+
  ''.join(f'<path d="M{x} 280V{y}" stroke="{GRAY}" stroke-width="2" stroke-dasharray="4 6"/><circle cx="{x}" cy="{y}" r="16" fill="{NAVY}"/>'+label(x,y+7,str(i+1),color='#fff',size=18,weight=700) for i,(x,y) in enumerate([(80,230),(300,110),(520,110),(740,180)]))+
  label(190,140,'smooth',color=BLUE,size=22,weight=600)+label(585,140,'at once',color=GRAY,size=20)+
  label(640,215,'lower',color=BLUE,size=22,weight=600)+label(410,312,'waypoints',size=20))
D['stby-scene']=svg(800,400,'STBY: the vehicle circles high over the point where the mode was set',
  sky(800,400,250)+f'<ellipse cx="400" cy="320" rx="230" ry="46" fill="#00000014"/>'+
  f'<path d="M400 318V120" stroke="{GRAY}" stroke-width="3" stroke-dasharray="6 8"/>'+
  f'<ellipse cx="400" cy="120" rx="230" ry="56" fill="none" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  f'<path d="M400 120H630" stroke="{NAVY}" stroke-width="3"/>'+label(520,108,'radius',color=NAVY,size=22,weight=600)+
  f'<path d="M400 318c-10-14-16-24-16-32a16 16 0 0 1 32 0c0 8-6 18-16 32z" fill="{ORANGE}"/>'+
  f'<use href="#plane" fill="{NAVY}" transform="translate(330 174) rotate(178) scale(1.7 1.2)"/>'+
  tag(400,385,'the point of STBY'))
D['taxi-scene']=svg(800,400,'TAXI on the airfield, top view: from the apron along the taxiway to the start of the runway',
  '<rect width="800" height="400" fill="#cfe2b8"/>'+
  f'<rect x="20" y="40" width="760" height="70" rx="6" fill="#7b8794"/><path d="M60 75H740" stroke="#fff" stroke-width="4" stroke-dasharray="30 22"/>'+
  ''.join(f'<rect x="{30+i*10}" y="50" width="5" height="50" fill="#fff"/>' for i in range(4))+
  f'<rect x="460" y="280" width="300" height="100" rx="10" fill="#9aa6b2"/>'+
  f'<path d="M540 300C540 200 160 240 130 110" fill="none" stroke="#9aa6b2" stroke-width="34"/>'+
  f'<path d="M540 300C540 200 160 240 130 110" fill="none" stroke="#f2c94c" stroke-width="4"/>'+
  f'<path d="M540 300C540 200 160 240 130 110" fill="none" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  f'<use href="#plane" fill="{ORANGE}" transform="translate(360 222) rotate(-168) scale(1.7)"/>'+
  label(400,82,'',size=1)+tag(610,350,'apron')+tag(300,290,'taxiway')+tag(560,160,'runway',c='#fff'.replace('#fff',NAVY)))
D['landing-goaround']=svg(800,360,'Go-around: CANCEL on the final, full throttle, climb to the safe altitude, then the landing starts again',
  SIDE+f'<path d="M380 310H790" stroke="{GRAY}" stroke-width="8" stroke-linecap="round"/>'+
  f'<path d="M20 60L330 220" fill="none" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  f'<path d="M330 220Q390 250 470 190T760 60" fill="none" stroke="{ORANGE}" stroke-width="5" marker-end="url(#o)"/>'+
  f'<circle cx="330" cy="220" r="12" fill="{ORANGE}"/>'+side(560,140,-30)+
  stage(300,290,'CANCEL','')+stage(600,230,'climb','full throttle')+stage(690,40,'INIT','')+
  label(140,40,'final',color=NAVY,size=24,weight=600))
D['rpv-gain']=svg(800,330,'RPV: the bank follows the stick; the whole stick gives the largest bank, at least 20 degrees',
  f'<path d="M80 165H740M410 30V300" stroke="{GRAY}" stroke-width="3"/>'+
  f'<path d="M110 280L710 50" stroke="{BLUE}" stroke-width="6"/>'+
  f'<circle cx="710" cy="50" r="10" fill="{ORANGE}"/><circle cx="110" cy="280" r="10" fill="{ORANGE}"/>'+
  label(700,195,'stick right',anchor='end',size=22)+label(120,145,'stick left',anchor='start',size=22)+
  label(690,40,'roll.cmd.max',anchor='end',color=ORANGE,size=22,weight=600)+label(130,310,'− roll.cmd.max',anchor='start',color=ORANGE,size=22,weight=600)+
  label(425,40,'bank',anchor='start',size=22))
D['flight-scene']=svg(800,400,'A whole flight: TAXI to the runway, TAKEOFF, the mission in WPT, LANDING on the runway',
  sky(800,400,310)+SIDE+
  f'<rect x="0" y="306" width="250" height="12" fill="#7b8794"/><rect x="560" y="306" width="240" height="12" fill="#7b8794"/>'+
  ''.join(f'<path d="M{x} 310l-12 0 12-44 12 44z" fill="#7fa36a"/>' for x in [300,330,470,500,530])+
  f'<path d="M20 300H150C260 300 260 150 360 150H480C580 150 580 300 680 300H780" fill="none" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  ''.join(f'<path d="M{x} 150v-34" stroke="{NAVY}" stroke-width="3"/><path d="M{x} 116h22l-6 8 6 8h-22z" fill="{NAVY}"/>' for x in [440,480])+
  side(60,292)+side(255,222,-45)+side(380,142)+side(580,222,45)+
  tag(70,370,'TAXI')+tag(230,370,'TAKEOFF',c=BLUE)+tag(420,80,'WPT')+tag(640,370,'LANDING',c=BLUE))
# ---------- nodes ----------
def bus(y,x1=20,x2=780): return f'<path d="M{x1} {y}H{x2}" stroke="{ORANGE}" stroke-width="8" stroke-linecap="round"/>'
def drop(x,y1,y2): return f'<path d="M{x} {y1}V{y2}" stroke="{ORANGE}" stroke-width="4"/>'
D['nodes']=svg(800,470,'The units of the autopilot are nodes on one CAN bus; the radio node links the vehicle with Ground Control',
  bus(200,20,560)+label(40,190,'CAN',anchor='start',color=ORANGE,size=22,weight=700)+
  ''.join(box(x,40,140,90,t,s,dark=(t=='NAV'))+drop(x+70,130,200) for x,t,s in [(30,'NAV','INS, Shiva'),(200,'GPS','position'),(370,'CAS','air data')])+
  ''.join(box(x,270,140,90,t,s)+drop(x+70,200,270) for x,t,s in [(30,'IFC','ports'),(200,'Servo','drives'),(370,'COM','radio')])+
  f'<path d="M520 315C580 315 590 250 640 250" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  label(590,235,'radio',color=BLUE,size=20,weight=600)+
  box(640,200,140,90,'COM','ground')+arrow('M710 290V352')+box(640,360,140,90,'Ground','Control',dark=True)+
  label(290,440,'Add nodes as needed, two of a kind for redundancy',size=20))
D['node-nav']=svg(800,380,'NAV: the IMU inside and the sensors of the network go into INS; Shiva flies; the commands and the telemetry go out',
  box(20,30,200,90,'IMU, compass','inside')+box(20,150,200,90,'GPS, CAS','from CAN')+box(20,270,200,80,'Mission','from GCS')+
  arrow('M220 75C260 75 260 170 292 170')+arrow('M220 195H292')+arrow('M220 310C260 310 260 220 292 220')+
  f'<rect x="300" y="110" width="200" height="170" rx="14" fill="{NAVY}"/>'+label(400,160,'NAV',color='#fff',size=30,weight=700)+label(400,200,'INS',color='#c9d6e3',size=22)+label(400,232,'Shiva',color='#c9d6e3',size=22)+label(400,262,'scripts',color='#c9d6e3',size=20)+
  arrow('M500 160H572')+arrow('M500 235H572')+box(580,110,200,90,'Controls','to servos')+box(580,210,200,90,'Telemetry','to COM'))
D['node-gps']=svg(800,320,'GPS: the receiver takes the satellites, the compass of the board adds the heading; both go to INS over CAN',
  ''.join(f'<g transform="translate({x} {y})" fill="{NAVY}"><rect x="-10" y="-8" width="20" height="16" rx="3"/><rect x="-36" y="-5" width="22" height="10"/><rect x="14" y="-5" width="22" height="10"/></g>' for x,y in [(70,50),(170,30),(270,60)])+
  ''.join(f'<path d="M{x} {y+14}L{x+ (250-x)*0.5} 168" stroke="{GRAY}" stroke-width="2" stroke-dasharray="5 6"/>' for x,y in [(70,50),(170,30),(270,60)])+
  box(80,170,260,110,'GPS','receiver, compass',dark=True)+arrow('M340 225H452')+label(395,205,'CAN',color=ORANGE,size=20,weight=700)+
  box(460,170,320,110,'INS','position, speed, heading'))
D['node-cas']=svg(800,330,'CAS: the pitot tube gives the total and the static pressure; the node turns them into airspeed and altitude and heats the tube',
  f'<path d="M30 110H200" stroke="{NAVY}" stroke-width="12" stroke-linecap="round"/><path d="M200 110V170" stroke="{NAVY}" stroke-width="10"/>'+
  label(110,85,'pitot tube',color=NAVY,size=22,weight=600)+
  f'<path d="M60 132q10 10 0 20q-10 10 0 20M100 132q10 10 0 20q-10 10 0 20" fill="none" stroke="{ORANGE}" stroke-width="4"/>'+label(80,210,'heater',color=ORANGE,size=20,weight=600)+
  box(150,170,250,110,'CAS','pressure sensors',dark=True)+arrow('M400 225H492')+label(445,205,'CAN',color=ORANGE,size=20,weight=700)+
  box(500,170,280,110,'INS','airspeed, altitude'))
D['node-com']=svg(800,375,'COM: the radio node on board and the same node on the ground link the vehicle with Ground Control',
  box(20,120,200,110,'COM','on board',dark=True)+label(120,90,'from CAN: telemetry',size=20)+
  f'<path d="M230 175H560" stroke="{BLUE}" stroke-width="5" stroke-dasharray="14 10"/>'+
  f'<path d="M300 150q20 25 0 50M330 140q30 35 0 70M490 150q-20 25 0 50M460 140q-30 35 0 70" fill="none" stroke="{BLUE}" stroke-width="4"/>'+
  label(395,160,'radio',color=BLUE,size=24,weight=600)+label(395,215,'up to 100 km',size=20)+
  box(570,120,210,110,'COM','on the ground')+arrow('M675 230V262')+box(570,270,210,90,'Ground','Control',dark=True))
D['node-ifc']=svg(800,380,'IFC: the multiplexer maps any signal of the node to any of its ports: servos, inputs, serial devices, power',
  box(20,140,160,100,'CAN','network')+arrow('M180 190H242',both=True)+
  f'<rect x="250" y="100" width="220" height="180" rx="14" fill="{NAVY}"/>'+label(360,170,'IFC',color='#fff',size=30,weight=700)+label(360,210,'multiplexer',color='#c9d6e3',size=22)+
  ''.join(arrow(f'M470 190C505 190 505 {y+35} 552 {y+35}',both=True)+box(560,y,220,70,t) for y,t in [(20,'Servos, PWM'),(110,'Analog inputs'),(200,'Serial devices'),(290,'Power lines')]))
D['node-servo']=svg(800,320,'Servo: the drive takes the position command, its own regulators turn the motor, the telemetry goes back',
  box(20,110,200,110,'Command','position',dark=False)+arrow('M220 165H292')+
  f'<rect x="300" y="80" width="220" height="170" rx="14" fill="{NAVY}"/>'+label(410,140,'Servo',color='#fff',size=30,weight=700)+label(410,180,'position',color='#c9d6e3',size=22)+label(410,212,'velocity',color='#c9d6e3',size=22)+
  arrow('M520 165H592')+f'<circle cx="680" cy="165" r="70" fill="#fff" stroke="{BLUE}" stroke-width="4"/>'+label(680,175,'motor',color=NAVY,size=26,weight=600)+
  arrow('M410 250V280H120V228',dash=True)+label(265,305,'telemetry, faults',size=20))
D['node-ghanta']=svg(800,280,'Ghanta: a USB stick that links a computer with the CAN network of the vehicle',
  box(20,90,220,110,'Computer','Ground Control')+arrow('M240 145H302',both=True)+label(270,125,'USB',color=BLUE,size=20,weight=600)+
  box(310,90,180,110,'Ghanta','USB-CAN',dark=True)+arrow('M490 145H552',both=True)+label(520,125,'CAN',color=ORANGE,size=20,weight=700)+
  box(560,90,220,110,'Vehicle','nodes'))
D['node-sim']=svg(800,300,'SIM: the firmware of the autopilot runs on the computer; X-Plane gives the sensors and flies the controls',
  box(20,100,180,110,'X-Plane','simulator')+arrow('M200 155H292',both=True)+label(246,135,'sensors',size=19)+label(246,190,'controls',size=19)+
  box(300,100,200,110,'SIM','APX firmware',dark=True)+arrow('M500 155H592',both=True)+label(546,135,'telemetry',size=19)+
  box(600,100,180,110,'Ground','Control'))

# ---- Shiva: mission, safety and the rest
RED='#c53030'
def flag(x,y,n,c=NAVY):
    return f'<path d="M{x} {y}v-40" stroke="{c}" stroke-width="4"/><path d="M{x} {y-40}h30l-8 10 8 10h-30z" fill="{c}"/>'+label(x+13,y-24,str(n),color='#fff',size=16,weight=700)
D['mission-objects']=svg(800,440,'The objects of a mission on the map: runway, taxiway, waypoints with actions, a point of interest and a geofence',
  mapbg(800,440)+
  f'<path d="M60 380L330 300" stroke="{GRAY}" stroke-width="22" stroke-linecap="round"/><path d="M75 376L315 304" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>'+
  f'<path d="M40 300L120 300L150 350" fill="none" stroke="#e9d9a8" stroke-width="10" stroke-linejoin="round"/>'+
  ''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="{NAVY}"/>' for x,y in [(40,300),(120,300),(150,350)])+
  f'<path d="M330 300L300 150L520 80L700 200L600 330" fill="none" stroke="{BLUE}" stroke-width="5" stroke-linejoin="round"/>'+
  flag(300,150,1)+flag(520,80,2)+flag(700,200,3)+flag(600,330,4)+
  f'<circle cx="470" cy="230" r="55" fill="none" stroke="{ORANGE}" stroke-width="4" stroke-dasharray="8 8"/><circle cx="470" cy="230" r="9" fill="{ORANGE}"/>'+
  f'<circle cx="700" cy="380" r="45" fill="{RED}" fill-opacity=".18" stroke="{RED}" stroke-width="3"/>'+
  tag(190,420,'runway')+tag(90,270,'taxiway')+tag(470,310,'point of interest',c=ORANGE,size=20)+
  tag(220,105,'ALT, TRK',size=18)+tag(420,45,'SPEED, CAM',size=18)+tag(700,425,'no-fly zone',c=RED,size=20))
D['mission-wpt']=svg(800,300,'At each waypoint: the altitude and track actions apply when the point is chosen, the others after it is passed',
  box(20,90,200,110,'Chosen','waypoint N')+arrow('M220 145H292')+
  box(300,90,200,110,'Flying','to the point')+arrow('M500 145H572')+
  box(580,90,200,110,'Passed','the point')+
  label(120,240,'ALT, TRK',color=NAVY,size=22,weight=600)+label(665,240,'SPEED, POI, SCR, CAM',color=NAVY,size=20,weight=600)+
  label(120,268,'at once',size=20)+label(680,268,'after the point',size=20)+
  arrow('M680 90V40H120V82',dash=True)+label(400,30,'next waypoint',size=20))
D['geofence']=svg(800,420,'Geofence, top view: the vehicle stays in the flight area; near a no-fly zone the heading is turned away from it',
  mapbg(800,420)+
  f'<path d="M40 60L760 40L770 390L60 380Z" fill="{BLUE}" fill-opacity=".08" stroke="{BLUE}" stroke-width="4" stroke-dasharray="14 10"/>'+
  f'<circle cx="430" cy="210" r="80" fill="{RED}" fill-opacity=".22" stroke="{RED}" stroke-width="4"/>'+
  f'<circle cx="430" cy="210" r="150" fill="none" stroke="{RED}" stroke-width="2" stroke-dasharray="6 8"/>'+
  f'<path d="M100 220L280 215" stroke="{GRAY}" stroke-width="3" stroke-dasharray="6 8"/><path d="M280 215L590 205" stroke="{GRAY}" stroke-width="3" stroke-dasharray="6 8" opacity=".6"/>'+
  f'<path d="M100 220L280 215C330 214 350 330 430 330C510 330 540 214 600 210L700 205" fill="none" stroke="{ORANGE}" stroke-width="5" marker-end="url(#o)"/>'+
  f'<use href="#plane" fill="{NAVY}" transform="translate(200 218) scale(1.6)"/>'+
  tag(430,205,'DENY',c=RED)+tag(560,90,'safe distance: 2 × loiter radius',c=RED,size=18)+
  tag(170,95,'SAFE: flight area',c=BLUE,size=20)+tag(430,375,'avoid: heading turned away',c=ORANGE,size=20))
D['safety-link']=svg(800,380,'Lost link: after the timeout the vehicle climbs to the set altitude if lower and starts the landing',
  sky(800,380,300)+SIDE+
  f'<path d="M40 210H300" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  f'<path d="M300 210Q380 210 440 150L760 150" fill="none" stroke="{ORANGE}" stroke-width="5" marker-end="url(#o)"/>'+
  side(110,210)+side(560,150)+
  f'<g stroke="{RED}" stroke-width="6" stroke-linecap="round"><path d="M190 120l30 30M220 120l-30 30"/></g>'+
  label(205,100,'link lost',color=RED,size=22,weight=700)+
  f'<path d="M190 250H300" stroke="{NAVY}" stroke-width="3" marker-end="url(#a)"/>'+label(245,280,'timeout',color=NAVY,size=20,weight=600)+
  tag(400,110,'up to datalink.alt',size=20)+tag(660,110,'LANDING',c=ORANGE)+tag(400,350,'WPT, UAV, STBY …',c=GRAY,size=20))
D['safety-ers']=svg(800,380,'ERS: the vehicle sinks faster than the limit for the set time; the engine is cut and the parachute is released',
  sky(800,380,320)+SIDE+
  f'<path d="M60 90H260Q330 90 380 200" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  side(150,90)+side(360,170,55)+
  f'<path d="M420 120V250" stroke="{RED}" stroke-width="4" marker-end="url(#a)"/>'+label(430,190,'sink &gt; ers.vs',anchor='start',color=RED,size=20,weight=700)+label(430,215,'for ers.time',anchor='start',size=20)+
  f'<path d="M590 140Q650 60 710 140Z" fill="{ORANGE}"/><path d="M590 140L650 230M710 140L650 230M650 140V230" stroke="{GRAY}" stroke-width="2"/>'+
  f'<use href="#side" fill="{NAVY}" transform="translate(650 240) scale(1.3)"/>'+
  tag(650,300,'engine off, parachute',c=ORANGE,size=20)+tag(160,40,'normal flight',size=20))
D['guide']=svg(800,380,'Guide in UAV mode: READY flies normally; ACTIVE turns to the target; GUIDED dives along the slope at a fixed throttle; the trigger fires near the target',
  sky(800,380,320)+SIDE+
  f'<path d="M30 80H260" stroke="{BLUE}" stroke-width="4" stroke-dasharray="10 8"/>'+
  f'<path d="M260 80H400L700 300" fill="none" stroke="{ORANGE}" stroke-width="5"/>'+
  side(120,80)+side(330,80)+side(530,175,36)+
  f'<path d="M700 320c-12-16-18-28-18-36a18 18 0 0 1 36 0c0 8-6 20-18 36z" fill="{RED}"/>'+
  f'<circle cx="650" cy="263" r="10" fill="none" stroke="{RED}" stroke-width="3"/>'+
  stage(120,140,'READY','UAV flight')+stage(330,140,'ACTIVE','turn to target')+stage(400,250,'GUIDED','slope, fixed throttle',c=ORANGE)+
  tag(610,350,'trigger',c=RED,size=20)+label(745,265,'target',color=RED,size=20,weight=600))
D['cam']=svg(800,320,'Camera by distance: a shot every set number of meters along the way; by time: every set number of milliseconds',
  mapbg(800,320)+f'<path d="M40 200H760" stroke="{BLUE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  ''.join(f'<g transform="translate({x} 200)"><rect x="-16" y="-12" width="32" height="24" rx="5" fill="{NAVY}"/><circle r="7" fill="#fff"/><path d="M-6 -12l4-6h4l4 6" fill="{NAVY}"/></g>' for x in range(110,760,130))+
  f'<path d="M110 250H240" stroke="{NAVY}" stroke-width="3" marker-end="url(#a)" marker-start="url(#a)"/>'+tag(175,290,'cmd.cam.dshot, m',size=20)+
  f'<use href="#plane" fill="{ORANGE}" transform="translate(700 200) scale(1.7)"/>'+
  tag(400,60,'a shot: a 50 ms pulse on ctr.cam.shot',size=20))
def speedbar():
    y=170; xs={'VSO':120,'VSI':200,'VY':300,'VC':430,'VNO':600,'VNE':720}
    s=f'<rect x="60" y="{y-18}" width="680" height="36" rx="18" fill="{MIST}" stroke="{BLUE}" stroke-width="2"/>'
    s+=f'<rect x="60" y="{y-18}" width="60" height="36" rx="18" fill="{RED}" fill-opacity=".25"/><rect x="720" y="{y-18}" width="20" height="36" rx="10" fill="{RED}" fill-opacity=".35"/>'
    sub={'VSO':'stall, flaps','VSI':'stall, clean','VY':'best climb','VC':'cruise','VNO':'normal max','VNE':'never exceed'}
    for i,(k,x) in enumerate(xs.items()):
        up=i%2==0
        s+=f'<path d="M{x} {y-18}V{y+18}" stroke="{NAVY}" stroke-width="4"/>'
        yy=y-50 if up else y+60
        s+=label(x,yy,k,color=NAVY,size=24,weight=700)+label(x,yy+24,sub[k],size=18)
    return s
D['perf-speeds']=svg(800,300,'The speeds of shiva.perf on one scale: stall with flaps, stall clean, best climb, cruise, normal maximum, never exceed',
  speedbar()+label(400,285,'airspeed, m/s',size=20))
D['estimators']=svg(800,420,'Estimators: from the INS state they compute airspeed, bearing, slip, distance to the target, ETA and fuel for the regulators, the procedures and Ground Control',
  box(20,160,150,100,'INS','state')+
  f'<rect x="230" y="20" width="340" height="380" rx="16" fill="{MIST}" stroke="{BLUE}" stroke-width="3"/>'+
  label(400,60,'shiva.est',color=NAVY,size=26,weight=700)+
  ''.join(box(255,80+i*52,290,44,'','')+label(400,110+i*52,t,color=NAVY,size=22,weight=600) for i,t in enumerate(['airspeed, energy, L/D','in the air','bearing','slip','target: distance, heading','ETA, fuel, range']))+
  box(610,60,180,90,'Regulators')+box(610,170,180,90,'Procedures')+box(610,280,180,90,'Ground','Control')+
  arrow('M170 210H222')+arrow('M570 105H602')+arrow('M570 215H602')+arrow('M570 325H602'))
D['init']=svg(800,260,'Init at power-on: each bound variable gets its value, locally only; then the node starts to send data',
  box(20,80,200,100,'Power on')+arrow('M220 130H292')+box(300,80,220,100,'init.bind','= init.value')+arrow('M520 130H592')+box(600,80,180,100,'Network','on',dark=True)+
  label(410,220,'brakes, ignition: local only',size=20))

# ---- Shiva regulators
def sbox(x,y,w,h,t,sub=None,dark=False,c=None):
    f,st,tc,sc=(NAVY,NAVY,'#fff','#c9d6e3') if dark else ('#fff',c or BLUE,NAVY,GRAY)
    r=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{f}" stroke="{st}" stroke-width="3"/>'
    if sub: return r+label(x+w/2,y+h/2-4,t,color=tc,size=22,weight=600)+label(x+w/2,y+h/2+22,sub,color=sc,size=18)
    return r+label(x+w/2,y+h/2+8,t,color=tc,size=22,weight=600)
D['reg-cascade']=svg(800,330,'A regulator in two loops: the angle error divided by tc gives the rate command; the rate loop with Kp, Ki and Kff gives the output to the servo',
  sbox(10,40,130,80,'command','angle')+arrow('M140 80H178')+
  f'<circle cx="200" cy="80" r="18" fill="#fff" stroke="{BLUE}" stroke-width="3"/>'+label(200,88,'−',color=NAVY,size=26,weight=700)+
  arrow('M218 80H256')+sbox(260,40,120,80,'÷ tc','limit Lp')+arrow('M380 80H418')+
  f'<circle cx="440" cy="80" r="18" fill="#fff" stroke="{BLUE}" stroke-width="3"/>'+label(440,88,'−',color=NAVY,size=26,weight=700)+
  arrow('M458 80H496')+sbox(500,40,140,80,'Kp, Ki, Kff','limit Lo',dark=True)+arrow('M640 80H678')+sbox(680,40,110,80,'servo','ail, elv')+
  arrow('M735 120V200H200V106',color='o')+label(470,225,'attitude, 100 Hz',color=ORANGE,size=20,weight=600)+
  arrow('M600 120V160H440V106',color='o')+label(520,180,'gyro rate, every sample',color=ORANGE,size=18)+
  label(320,280,'outer loop: angle',color=NAVY,size=22,weight=600)+label(570,280,'inner loop: rate',color=NAVY,size=22,weight=600)+
  f'<path d="M230 300H410M450 300H690" stroke="{GRAY}" stroke-width="2"/>')
D['reg-gain']=svg(800,330,'Gain by airspeed: gain.low at the stall speed, 1 at the cruise speed, gain.high at the never exceed speed',
  f'<path d="M80 270H760M80 270V30" stroke="{GRAY}" stroke-width="3"/>'+
  f'<path d="M80 150H760" stroke="{GRAY}" stroke-width="1.5" stroke-dasharray="5 6"/>'+label(70,156,'1',anchor='end',size=20)+
  f'<path d="M150 60Q300 150 420 150Q560 150 700 220" fill="none" stroke="{BLUE}" stroke-width="5"/>'+
  ''.join(f'<path d="M{x} 270V{y}" stroke="{GRAY}" stroke-width="2" stroke-dasharray="4 6"/>'+label(x,300,t,color=NAVY,size=22,weight=700) for x,y,t in [(150,60,'VSO'),(420,150,'VC'),(700,220,'VNE')])+
  tag(200,50,'gain.low',c=BLUE,size=20)+tag(700,200,'gain.high',c=BLUE,size=20)+label(560,320,'airspeed',size=18)+label(40,40,'gain',anchor='start',size=18))
D['reg-tilt']=svg(800,300,'The roll command: the command of the procedure, plus the bias, plus the stick, limited, slewed, then the regulator moves the ailerons',
  sbox(10,30,150,80,'procedure','cmd.att.roll')+arrow('M160 70H190')+sbox(195,30,130,80,'+ bias','procedures')+arrow('M325 70H355')+
  sbox(360,30,130,80,'+ stick','RC × max')+arrow('M490 70H520')+sbox(525,30,120,80,'limit','cmd.max')+arrow('M645 70H675')+sbox(680,30,110,80,'slew','cmd.slew')+
  arrow('M735 110V170H600V198')+sbox(450,200,300,80,'rate regulator','ailerons, elevator',dark=True)+
  label(220,240,'pitch: the same,',size=20)+label(220,268,'plus pacc, nacc',size=20))
D['reg-yaw']=svg(800,360,'Yaw in slip mode: the rudder keeps the ball in the middle; in a turn it adds the rate of a coordinated turn',
  sky(800,360,300)+front(230,150,25)+front(590,150,25)+
  f'<path d="M180 250L280 250" stroke="{GRAY}" stroke-width="10" stroke-linecap="round"/><circle cx="262" cy="250" r="12" fill="{RED}"/>'+
  f'<path d="M540 250L640 250" stroke="{GRAY}" stroke-width="10" stroke-linecap="round"/><circle cx="590" cy="250" r="12" fill="{NAVY}"/>'+
  tag(230,40,'slip: the ball is off',c=RED,size=20)+tag(590,40,'coordinated: in the middle',size=20)+
  arrow('M340 150H470')+label(405,135,'rudder',color=BLUE,size=20,weight=600)+tag(400,335,'est.air.slip → shiva.yaw.slip.gain',size=18))
D['reg-hdg']=svg(800,400,'L1 guidance, top view: the vehicle aims at a point L1 ahead on the line and banks to reach it; a longer L1 period gives a softer path',
  mapbg(800,400)+f'<path d="M40 300L760 120" stroke="#fff" stroke-width="12" opacity=".7"/><path d="M40 300L760 120" stroke="{BLUE}" stroke-width="4"/>'+
  f'<path d="M130 395Q300 280 600 160" fill="none" stroke="{ORANGE}" stroke-width="5" stroke-dasharray="12 9"/>'+
  f'<path d="M223 337L480 190" stroke="{NAVY}" stroke-width="2.5" stroke-dasharray="6 6"/><circle cx="480" cy="190" r="10" fill="{NAVY}"/>'+
  f'<use href="#plane" fill="{NAVY}" transform="translate(223 337) rotate(-30) scale(1.8)"/>'+
  tag(480,160,'L1 point',size=20)+tag(370,300,'L1',size=20)+tag(660,200,'track A → B',c=BLUE,size=20)+
  tag(560,370,'bank = atan(a / g), a ~ V² sin η / L1',size=18))
D['reg-tecs']=svg(800,360,'TECS: the throttle sets the total energy, height plus speed; the pitch shares it between height and speed by the weight',
  sbox(20,40,220,90,'altitude error','÷ alt.tc')+sbox(20,190,220,90,'speed error','÷ spd.tc')+
  f'<rect x="300" y="60" width="200" height="200" rx="16" fill="{MIST}" stroke="{BLUE}" stroke-width="3"/>'+
  label(400,120,'energy',color=NAVY,size=24,weight=700)+label(400,150,'potential g·h',size=19)+label(400,176,'kinetic ½V²',size=19)+label(400,214,'weight',color=NAVY,size=19,weight=600)+label(400,238,'shiva.spd.weight',size=16)+
  arrow('M240 85H292')+arrow('M240 235H292')+
  sbox(560,40,220,90,'throttle','total: sum',dark=True)+sbox(560,190,220,90,'pitch','balance',dark=True)+
  arrow('M500 110H552')+arrow('M500 210H552')+label(300,320,'0: altitude first',color=GRAY,size=20)+label(520,320,'1: speed first',color=GRAY,size=20))
D['reg-eng']=svg(800,300,'Engine governor: the RPM error gives the throttle with Kp, Ki, Kd and a feed-forward; or TECS drives the throttle or the prop pitch',
  sbox(10,40,160,80,'TECS','engine command')+arrow('M170 80H196')+sbox(200,40,190,80,'RPM command','rpm.min … max')+arrow('M390 80H416')+
  sbox(420,40,180,80,'governor','Kp, Ki, Kd, Kff',dark=True)+arrow('M600 80H626')+sbox(630,40,160,80,'throttle','thr.min … max')+
  arrow('M710 120V200H510V128',color='o')+label(620,225,'est.eng.rpm',color=ORANGE,size=20,weight=600)+
  label(400,270,'no governor (Kp = 0): TECS sets the throttle itself',size=20))
D['reg-taxi']=svg(800,380,'Taxi, top view: steering follows the taxiway with L1; the brakes hold the speed',
  mapbg(800,380)+f'<path d="M40 320L300 320Q420 320 460 230L560 60" fill="none" stroke="#e9d9a8" stroke-width="44" stroke-linejoin="round"/>'+
  f'<path d="M40 320L300 320Q420 320 460 230L560 60" fill="none" stroke="{BLUE}" stroke-width="4" stroke-dasharray="12 9"/>'+
  f'<use href="#plane" fill="{NAVY}" transform="translate(230 320) scale(1.8)"/>'+
  tag(180,250,'steering: str, track.dist',size=20)+tag(620,300,'brakes: speed above shiva.perf.GS',c=ORANGE,size=20)+tag(640,60,'track.trig: off the line, slow down',size=18))
D['reg-wing']=svg(800,330,'Automatic flaps: full flaps.max at the stall speed, none at the cruise speed; takeoff and landing set their own flaps',
  f'<path d="M80 270H760M80 270V30" stroke="{GRAY}" stroke-width="3"/>'+
  f'<path d="M80 60H180L460 270H740" fill="none" stroke="{BLUE}" stroke-width="5"/>'+
  ''.join(f'<path d="M{x} 270V{y}" stroke="{GRAY}" stroke-width="2" stroke-dasharray="4 6"/>'+label(x,300,t,color=NAVY,size=22,weight=700) for x,y,t in [(180,60,'VSO'),(460,270,'VC')])+
  tag(290,60,'flaps.max',c=BLUE,size=20)+label(610,320,'airspeed',size=18)+label(40,40,'flaps',anchor='start',size=18)+
  tag(600,150,'airbrakes: extra energy (tecs)',c=ORANGE,size=18)+tag(600,200,'or the glide path (dist)',c=ORANGE,size=18))
D['reg-hover']=svg(800,380,'Hover, top view: far from the point the velocity command comes from the distance; near it the vehicle holds the position',
  mapbg(800,380)+f'<circle cx="560" cy="190" r="60" fill="none" stroke="{BLUE}" stroke-width="3" stroke-dasharray="8 8"/>'+
  f'<path d="M560 190c-12-16-18-28-18-36a18 18 0 0 1 36 0c0 8-6 20-18 36z" fill="{ORANGE}"/>'+
  f'<g fill="{NAVY}" transform="translate(170 190)"><circle r="12"/><circle cx="-24" cy="-24" r="14" fill="none" stroke="{NAVY}" stroke-width="4"/><circle cx="24" cy="-24" r="14" fill="none" stroke="{NAVY}" stroke-width="4"/><circle cx="-24" cy="24" r="14" fill="none" stroke="{NAVY}" stroke-width="4"/><circle cx="24" cy="24" r="14" fill="none" stroke="{NAVY}" stroke-width="4"/></g>'+
  arrow('M220 190H480')+tag(350,160,'speed = distance ÷ hover.tc',size=20)+tag(560,290,'pos: hold the point',c=BLUE,size=20)+tag(170,290,'vel: speed from the stick',size=20))
for k,v in D.items():
    open(f'{OUT}/{k}.svg','w').write(v)
