
bed(9.308,-2.179,.314,2.682)
group=collection('02 • Single-sample component accounting')
bank(-1.655,-1.666,5.738,.996,1.749)
for i,key in enumerate(['moveYleft','moveYmid','moveYright']):
 x=-3.501+1.837*i
 bank(x,.074,1.364,2.602,.589,'Iron',-.273)
 ring('Sample plug',(x,1.541,0),.334,.337,'Chrome','y')
 ring('Clamp',(x,1.648,0),.401,.172,'Iron','y',n=12)
 box('Dark back',(x,-.019,.052),(1.107,1.933,.074),'Black',.041)
 for sg in [-1,1]:
  barrel('Vertical guide',x+sg*.591,-1.07,1.046,.047,'Chrome',.421)
  barrel('Index shoe',x+sg*.591,-.997,-.853,.072,'Steel',.421,key,.048)
 cursor(key,x,-.925,.542,1.268,.026,'Signal' if i==1 else 'Brushed')
 plate('ABC'[i],(x,1.203,.085),.741,.277)
 if i<2:
  ring('Stoichiometric connection',(x+.919,1.868,0),.047,1.834,'Chrome','x')
  ring('Direction index',(x+.931,1.868,0),.133,.211,'Signal','x',n=8)
 barrel('Cap',x,1.69,1.918,.089,'Brushed')
box('Time panel',(-1.664,-1.669,.943),(5.487,.723,.078),'Ivory',.018)
ticks(-4.048,-1.732,.997,4.768,40,.131)
for j in range(9):text(format(j/2,'.1f'),(-4.048+.596*j,-1.481,1.007),.15,'Ink')
cursor('moveXtime',-4.048,-1.749,1.069,.027,.197,'Black')
cursor('moveXpeak',-4.048,-1.905,1.061,.068,.107)
text('s',(.918,-1.722,1),.147,'Ink')
group=collection('03 • Intermediate concentration and rate preset')
bank(2.972,-.211,2.837,3.938,1.521)
ranges[code]=((0,4),(0,1))
dial(1,2.972,.526,1.087,z=.98)
plate('6 : 1      1 : 6      1 : 1',(2.977,-.847,.841),2.236,.304)
ctrl(2.294,-1.547,'wheel',.407,.912)
ctrl(3.6,-1.582,'selector',.306,.923)

