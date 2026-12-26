(()=>{document.title=`粒子配分函数的计算 · 物理化学 § 9.5
`;const sn=document.createElement("style");sn.textContent=`/*Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

Digitized data copyright (c) 2010 Google Corporation.
Copyright (c) 2012 Red Hat, Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
*/
@font-face{font-family:JTText;src:url(assets/JTText-100-normal.4982438c644f7b0c.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:JTMono;src:url(assets/JTMono-400-normal.72f4d400fe32b390.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:JTMono;src:url(assets/JTMono-500-normal.99b42777ec55b62b.woff2) format("woff2");font-weight:500 900;font-style:normal;font-display:swap}
@font-face{font-family:JTMath;src:url(assets/JTMath-400-normal.985009a3c77fd21a.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:JTMath;src:url(assets/JTMath-400-italic.ad52df8535e59310.woff2) format("woff2");font-weight:400;font-style:italic;font-display:swap}
*{box-sizing:border-box}
:root{--paper:#f7f7f5;--ink:#101010;--soft:#51514c;--line:#cdcdc8;--fill:#eaeae5;--white:#fff;--dim:#f5f5f2;--dot:#deded8;--mono:JTMono,"SFMono-Regular",Consolas,monospace;--math:JTMath,"Times New Roman",serif;--sans:JTText,"PingFang SC","Microsoft YaHei",sans-serif}
body.dark{--paper:#151615;--ink:#f5f5ef;--soft:#c6c6be;--line:#53554f;--fill:#30322f;--white:#1d1e1d;--dim:#252624;--dot:#353632;color-scheme:dark}
html,body{height:100%;margin:0;overflow:hidden;overscroll-behavior:none}body{font:17px/1.5 var(--sans);color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased;user-select:none;touch-action:manipulation}
button,input{font:inherit;color:inherit;border-radius:0}button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 14px;font-size:15px;font-weight:500;background:var(--dim);border:1px solid var(--line);cursor:pointer;white-space:nowrap}
button:hover{border-color:var(--ink);background:var(--fill)}button.sel{border-color:var(--ink);background:var(--fill);box-shadow:inset 0 -3px var(--ink);font-weight:700}
button.major,.inverse{background:var(--ink);color:var(--white);border-color:var(--ink)}button.major:hover{opacity:.82}button:active{translate:0 1px}
button:disabled{opacity:.28;cursor:default}button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline:2px dashed var(--ink);outline-offset:3px}
figure,h1,h2,h3,h4,p{margin:0}small,.small{font-size:14px;color:var(--soft)}.mono,output{font-family:var(--mono);font-variant-numeric:tabular-nums}
sub,sup{font-size:.63em;line-height:0}sub{vertical-align:-.28em}i,.math{font-family:var(--math);font-weight:400}.math{white-space:nowrap}.math sub{font-style:normal}
svg{display:block;overflow:visible;color:var(--ink)}svg text{font:16px var(--sans);fill:currentColor}svg .tick{font:15px var(--mono);fill:var(--soft)}svg .var{font:italic 24px var(--math)}svg .lab{font:600 17px var(--sans)}svg .tag{font:600 15px var(--mono);fill:var(--white)}svg .outline{paint-order:stroke;stroke:var(--white);stroke-width:6px;stroke-linejoin:round}
[data-drag],input[type=range],.digit{touch-action:none;cursor:ew-resize}svg[data-drag=air]{cursor:crosshair}
input[type=range]{appearance:none;width:100%;height:26px;background:linear-gradient(var(--line),var(--line)) center/100% 4px no-repeat;margin:2px 0;display:block}
input[type=range]::-webkit-slider-thumb{appearance:none;width:18px;height:18px;background:var(--ink);border:2px solid var(--white);outline:1px solid var(--ink)}
input[type=range]::-moz-range-thumb{width:16px;height:16px;background:var(--ink);border-radius:0;border:2px solid var(--white);outline:1px solid var(--ink)}
#stage,.mini{position:absolute;width:1280px;height:720px;transform-origin:0 0;background:radial-gradient(var(--dot) .85px,transparent 1.1px) 0 0/24px 24px,var(--paper);overflow:hidden}
#page,.surface{position:absolute;inset:0 58px 54px}header{height:133px;padding-top:40px}
h1,.eyebrow{display:flex;align-items:center;gap:14px;font-size:32px;line-height:1.26;letter-spacing:.012em;font-weight:700}
h1:before,.eyebrow:before{content:'';display:block;width:21px;height:28px;transform:skew(-11deg);background:linear-gradient(90deg,var(--ink) 0 47%,transparent 47% 65%,var(--soft) 65%)}
header p{font-size:17px;color:var(--soft);margin-top:11px}
header .corner{float:right;font-size:14px;letter-spacing:.05em;color:var(--soft);font-weight:500;padding-top:8px}
.content{height:533px;position:relative}.panel{background:var(--white);border:1px solid var(--line);min-width:0;position:relative}
.padded{padding:22px 25px}.two{display:grid;grid-template-columns:1.65fr 1fr;gap:24px;height:100%}
.row,.between,.group,.center,.opening{display:flex;align-items:center;gap:10px}.between{justify-content:space-between}.center,.opening{justify-content:center}.group{gap:6px}.spread{display:flex;flex-direction:column;justify-content:space-between}
.vbox{display:flex;flex-direction:column;gap:16px}.rule{height:1px;background:var(--line)}.fill{background:var(--fill)}.thin{font-weight:400}
.hint{border-left:3px solid var(--ink);padding:10px 15px;font-size:15px;line-height:1.5;background:var(--fill)}
.label{font-size:15px;font-weight:600}.big{font-size:29px}.readout{font:600 30px/1.25 var(--mono);letter-spacing:-.03em}
.window{border:1px solid var(--ink);padding:14px 16px;background:var(--dim);border-left-width:4px}.window[data-double]{cursor:pointer}
.window .readout{margin-top:6px}.obscure{border:1px dashed var(--soft);letter-spacing:.12em;padding:3px 15px;display:inline-block;font:20px var(--mono);color:var(--soft)}.chip{border:1px solid var(--ink);font:600 13px var(--mono);padding:4px 8px;background:var(--fill);display:inline-block}
.plot{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:14px 12px}.plot svg{width:100%;max-height:100%;min-height:0}.plot figcaption{align-self:stretch;font-size:14px;color:var(--soft);border-top:1px solid var(--line);padding:10px 9px 1px;margin-top:8px}
.drum{display:flex;gap:4px;align-items:center;font:600 27px var(--mono);height:51px}
.digit{height:46px;min-width:34px;position:relative;font:inherit;padding:0 7px;border-color:var(--ink);cursor:ns-resize;overflow:hidden}
.digit:before,.digit:after{content:'';position:absolute;left:3px;right:3px;height:1px;background:var(--line);top:4px}.digit:after{top:auto;bottom:4px}.digit:hover{background:var(--ink);color:var(--white)}
.drum small{margin:0 9px 0 6px;font-size:16px}.drum .edit{margin-left:auto;font:14px var(--sans);min-height:31px;padding:4px 9px}.drum input{font:inherit;width:175px;background:var(--white);border:1px solid;padding:3px 8px}
.opening{height:100%;justify-content:space-between;position:relative}.intro{width:47%;flex:none;position:relative;z-index:1}.eyebrow{font-size:16px;letter-spacing:.085em}.hero{font-size:74px;line-height:1.28;letter-spacing:.038em;margin:35px 0 9px;font-weight:700}.en{font-size:18px;letter-spacing:.093em;font-weight:500;color:var(--soft);white-space:nowrap}.subtitle{border-left:4px solid var(--ink);padding-left:15px;margin-top:52px;font-size:20px;letter-spacing:.04em}
.plate{width:55%;position:absolute;right:-18px;top:50%;transform:translateY(-50%)}.plate svg{width:100%}.intro .chapterNo{font:700 108px/1 var(--mono);color:var(--line);margin:32px 0 20px}.intro h2{font-size:44px;line-height:1.32;letter-spacing:.015em;white-space:nowrap}
.intro p{font-size:19px;color:var(--soft);line-height:1.85;margin-top:22px}.keywords{margin-top:37px;white-space:pre;font-size:15px;letter-spacing:.07em;font-weight:600}
footer{position:absolute;bottom:4px;left:58px;right:58px;border-top:1px solid var(--line);height:40px;font-size:13px;display:flex;align-items:center;gap:16px;font-weight:500;color:var(--soft)}
footer .credit:before{content:'';display:inline-block;width:7px;height:7px;background:var(--ink);margin:0 9px 1px 0}footer .credit{margin-right:auto}footer button{min-height:29px;font-size:13px;padding:3px 10px}
#progress{position:absolute;bottom:0;left:0;height:3px;background:var(--ink);transition:width .21s}
#hud{display:flex;position:absolute;left:50%;bottom:42px;transform:translate(-50%,8px);padding:6px;opacity:0;pointer-events:none;white-space:nowrap;z-index:6;box-shadow:0 6px 24px #0002;background:var(--white);border:1px solid var(--line);transition:.2s}
#hud.up,#hud:focus-within{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
#hud button{background:none;border:none;border-right:1px solid var(--line);font-size:14px;min-height:34px;padding:4px 12px}
#hud button:hover{background:var(--fill)}
#layer:not(:empty){position:absolute;inset:0;background:#0006;z-index:10;display:flex;justify-content:flex-end;animation:appear .19s}
.drawer{position:relative;height:100%;width:518px;background:var(--white);border-left:1px solid var(--ink);padding:28px 30px;overflow:auto;user-select:text;overscroll-behavior:contain}
.drawer h2{font-size:22px}.drawer h3{font-size:15px;border-top:1px solid var(--line);margin:22px 0 7px;padding-top:15px}.drawer p{font-size:16px;line-height:1.85}.drawer a{color:inherit;display:block;margin-top:10px;text-underline-offset:4px}
.drawer .filters{flex-wrap:wrap;margin:16px 0}.filters button{font-size:14px;padding:5px 9px}.drawer details{padding:14px 3px;border-top:1px solid var(--line)}summary{font-weight:600;cursor:pointer;font-size:16px}.drawer details p{padding:9px 0}.index{width:100%;background:var(--paper);padding:18px 30px}.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:9px 13px;margin-top:14px}.thumb{height:145px;display:block;text-align:left;white-space:normal;position:relative;overflow:hidden;padding:0;background:var(--white)}.mini{transform:scale(.18);top:0;left:0;pointer-events:none}.thumb>span{position:absolute;left:0;bottom:0;right:0;padding:5px 7px;background:var(--white);font-size:12px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;border-top:1px solid var(--line)}.thumb.now>span{background:var(--ink);color:var(--white)}
.thumb.now{outline:2px solid var(--ink)}.index .grid{grid-template-columns:repeat(6,1fr)}.thumb{height:138px}.mini{transform:scale(.15)}
@keyframes appear{from{opacity:.08}to{opacity:1}}.arrive{animation:appear .22s}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
.station{height:390px;display:flex;flex-direction:column;padding:10px 22px 14px}
.station>.rig{height:280px;width:100%;flex:1;min-height:0}.piston:hover rect:last-child{stroke-width:3;stroke-dasharray:7 4}.labtop{height:36px}.labtop button{font-size:14px}
.timeline{gap:13px;margin-top:5px}.timeline output{width:64px;text-align:right;flex-shrink:0}.timeline svg{width:65px}.timeline button{font-size:14px;padding:5px 10px}.timeline button:first-child{width:100px;flex:none}
.shares,.works{height:129px;margin-top:14px;padding:14px 26px;background:var(--white);border:1px solid var(--line)}.shares>div{flex:1}.shares .big{font-size:26px;margin-top:4px}.shares .mono{font-size:23px}
.works{padding:11px 26px}.works .math{font-size:24px}.works>.between:first-child>div{min-width:42%}.bars{margin:8px 0 2px;font:16px var(--mono)}.bars>span{width:136px;flex-shrink:0;text-align:center}.baraxis{position:relative;flex:1;height:34px;background:linear-gradient(transparent 48%,var(--line) 48% 53%,transparent 53%)}
.baraxis:before{content:'';position:absolute;left:50%;height:100%;width:1px;background:var(--ink)}.baraxis b{position:absolute;background:var(--ink);height:18px;top:8px}.baraxis b:first-child{background:repeating-linear-gradient(45deg,var(--soft) 0 1px,var(--white) 1px 4px);outline:1px solid var(--ink)}
.blueprint{animation:dissolve 1.45s both}.jacket{animation:uncover 4s both}.plate .rig{isolation:isolate}
@keyframes dissolve{0%,36%{opacity:1}100%{opacity:0}}@keyframes uncover{0%,31%{transform:none}50%{opacity:1}90%,100%{transform:translateY(-290px);opacity:0}}
.macro{margin:auto;width:1140px;padding:26px 36px}.microbody{display:flex;justify-content:space-between;align-items:center;height:520px}.origin{width:550px;text-align:center;position:relative}.origin p{margin-top:22px}.callout{position:absolute;top:-14px;width:100%}.lens{width:476px;overflow:hidden;border-radius:50%;border:2px solid var(--ink);animation:lens .55s both;transform-origin:left center}
.lens .zoom{transform-origin:50% 50%;animation:zoom 4s both}.tracer{animation:drift 3.8s linear infinite}
@keyframes zoom{from{transform:scale(1)}to{transform:scale(1.43)}}@keyframes lens{from{opacity:0;transform:scale(.35)}}@keyframes drift{from{transform:translateX(50px)}to{transform:translateX(550px)}}
@media(prefers-reduced-motion:reduce){.jacket,.blueprint{display:none}.tracer{transform:translateX(300px)}}
.paused *{animation-play-state:paused!important}
.frac,.partial{display:inline-flex;align-items:center;vertical-align:middle;line-height:1.16}.frac{flex-direction:column;justify-content:center;gap:.06em}.frac>span{padding:0 .14em;min-width:100%;text-align:center}.frac>span:first-child{border-bottom:.046em solid currentColor;padding-bottom:.1em}.partial>span:not(.frac){font:1.38em var(--math);transform:scaleY(1.64);font-weight:300}.partial>sub{align-self:flex-end;line-height:.95}.partial[data-tip]{cursor:help;touch-action:none}.partial[data-tip]:hover,.partial[data-tip]:focus{background:var(--fill)}
.board{height:481px;padding:0 25px;display:flex;flex-direction:column;margin-bottom:12px}.boardhead{height:60px;margin-bottom:14px;border-bottom:1px solid var(--line)}.segments button{height:30px;min-height:0;width:37px;border:none;padding:0;background:linear-gradient(var(--line),var(--line)) center/31px 5px no-repeat;box-shadow:none}
.segments button.sel{background:linear-gradient(var(--ink),var(--ink)) center/31px 7px no-repeat}
.segments button.past{background:linear-gradient(var(--soft),var(--soft)) center/31px 5px no-repeat}
.expression{display:flex;justify-content:center;align-items:center;gap:.28em;font:46px/1.36 var(--math);white-space:nowrap;min-height:146px;flex:1}
.expression [data-id]{display:inline-block;position:relative}.expression [data-id].hot{background:var(--fill);box-shadow:0 3px var(--ink)}
.expression .partial{font-size:.84em}.expression .frac .partial{font-size:.78em}
.proof{margin:0 auto 23px;display:flex;justify-content:center;gap:30px;align-items:center;color:var(--soft);font-size:16px;height:92px}.proof .rig{width:265px}.exprnote{font-size:17px;font-weight:500}.proof .math{font-size:25px}
.auxbox{padding:14px 24px;background:var(--dim);border-top:1px solid var(--line);margin:0 -25px;min-height:127px;display:flex;align-items:center;gap:25px;justify-content:space-between}
.auxbox .readout{min-width:177px;text-align:right}.auxbox .math{font-size:25px}.auxbox .formula{font-size:27px}
#tip{position:absolute;bottom:20px;left:0;right:0;text-align:center;background:var(--ink);color:var(--white);padding:11px;z-index:3}
.formula{font:28px var(--math);display:flex;justify-content:center;align-items:center;gap:10px}
.integral{font-size:1.8em;display:inline-block;position:relative;line-height:1;margin-right:.5em}.integral>span{font-size:.32em;position:absolute;left:1.5em;top:0}.integral>span:last-child{top:auto;bottom:0;left:1em}
.overview{height:100%;display:flex;flex-direction:column;justify-content:center}.samples{border-collapse:collapse;width:100%;background:var(--white);table-layout:fixed}.samples th,.samples td{border:1px solid var(--line);padding:6px 8px;text-align:center}.samples th{font-size:15px;font-weight:600;background:var(--fill);height:41px}.samples td{height:62px}.sample{font-size:19px}.samples .delta{border-left:3px solid var(--ink);background:var(--dim)}.delta output{font-size:20px;font-weight:bold}
.conditions{display:flex;flex-direction:column;gap:5px;font:500 18px/1.4 var(--mono)}.conditions b{margin-bottom:6px}.samples .group button{min-width:78px}.samples button:disabled{opacity:.62}.samples button.sel:disabled{opacity:1;color:var(--white);background:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.chapter{position:relative;padding:12px 19px;height:174px;cursor:pointer}.chapter:hover,.chapter.done{border-color:var(--ink)}
.chapter h3{font-size:20px;margin:1px 0 6px}.chapter p{font-size:15px}.circle{padding:0;background:none;border:0;font:23px/1 var(--sans);height:26px;min-height:0}.circle:disabled{opacity:.75;pointer-events:none}.chapter>div:last-child{position:absolute;bottom:10px;left:19px;right:19px;color:var(--soft);font-size:13px;border-top:1px dashed var(--line);padding-top:7px}
.overviewline{height:61px}.endrow{height:85px}.final section{padding:22px 19px;height:123px}.final h3{font-size:18px;margin-top:14px}.chapterAir{width:49%}
.compare7{display:grid;grid-template-columns:1fr 1fr;gap:20px;height:387px}.miniExp{height:162px;display:flex;align-items:center;justify-content:center}.miniExp svg{width:100%;max-height:100%}.below7{height:126px;justify-content:space-between;margin-top:20px;padding:15px 27px;gap:24px}.below7 p{font-size:16px;margin-top:5px}
.tri{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line)}.tri>div{text-align:center;background:var(--dim);border-right:1px solid var(--line);padding:8px}.tri>div:last-child{background:var(--ink);color:var(--white);border:0}.tri .math{font-size:22px}.tri output{font-size:22px;display:block;font-weight:bold}.tri small,.inverse small{color:inherit}.tri+div .group button{flex:1}
.gasrow{display:grid;grid-template-columns:65px 105px 1fr 144px;gap:10px;align-items:center;padding:0 10px;font-size:17px;width:100%;height:57px;background:none;border:none;border-bottom:1px solid var(--line);text-align:right}
.gasrow>*:first-child{text-align:left}.gasrow.chosen{background:var(--fill);box-shadow:inset 4px 0 var(--ink)}.gasrow.locked{outline:1px dashed var(--ink);outline-offset:-4px}
.headrow{background:var(--dim);font-size:14px;height:42px;font-weight:600}.signed{height:100%;display:flex;position:relative;align-items:center}.signed:before{content:'';position:absolute;left:50%;width:1px;background:var(--ink);height:100%}.signed b{position:absolute;background:var(--ink);height:19px;min-width:0}.locked .signed b{background:repeating-linear-gradient(45deg,var(--soft) 0 1.5px,var(--white) 1.5px 4px);outline:1px solid var(--ink)}.thermo{padding:20px}.thermo>div+div{margin-top:8px;font-size:15px}.tinyRig{width:100%;height:115px}.tinyRig svg{height:100%;width:100%}.preset button{flex:1;flex-direction:column;min-height:51px;gap:0}.preset small{font-size:12px}.p18 .window .readout,.p19 .window .readout{font:600 24px var(--sans)}.p18 .plot>.original{height:430px}
.exercises{display:flex;flex-direction:column;gap:16px}.exercise{height:161px;display:grid;grid-template-columns:95px 1fr auto;padding:27px 28px;align-items:center}.exercise .spread{height:92px}.exercise h3{font-size:21px}.qno{font:600 54px var(--mono);color:var(--line)}.explain{color:var(--soft);font-size:16px}.explain b{color:var(--ink)}
.original{display:block;filter:grayscale(1);margin:auto;max-width:100%;max-height:100%;object-fit:contain}.origBox,.confirm{padding:26px 28px;margin:auto}.origBox{max-width:90%;max-height:96%}.origBox img{max-height:536px;margin:12px auto}.origBox h2{font-size:20px}.confirm p{margin:18px 0}.keyline{font-size:14px;margin-top:13px}.focus footer,.focus #progress{visibility:hidden}.mini *{animation:none!important}.mini .jacket,.mini .blueprint{display:none}
.narrow #page{inset:0 26px 80px}.narrow #page header{height:195px}.narrow #page header .corner{float:none;display:block;font-size:17px;margin-bottom:5px}.narrow #page header p{font-size:18px}.narrow #page .content{height:1018px}.narrow #page .two{grid-template-columns:1fr;grid-template-rows:510px 1fr;gap:16px}
.narrow #page .opening{flex-direction:column;justify-content:center;gap:60px}.narrow #page .intro{width:100%}.narrow #page .plate{position:relative;top:auto;right:auto;width:100%;transform:none}.narrow .eyebrow{font-size:20px}.narrow #page .intro p{font-size:23px}
.narrow #page .cards{grid-template-columns:1fr;gap:10px}.narrow #page .chapter{height:159px}.narrow #page .chapter p{font-size:17px}.narrow #page .samples th,.narrow #page .samples td{padding:5px 2px;height:74px}.narrow #page .samples .sample,.narrow #page .conditions{font-size:16px}
.narrow #page .samples button{min-width:0;padding:8px 6px;font-size:16px}.narrow #page .endrow{height:136px;flex-direction:column;justify-content:center}.narrow #page .delta output{font-size:18px;display:block}.narrow #page .delta .obscure{font-size:13px}.narrow .drawer{width:100%;font-size:24px}.narrow .drawer p,.narrow .drawer summary{font-size:22px}
.narrow #hud{width:710px;flex-wrap:wrap;justify-content:center;bottom:66px}.narrow #hud button{font-size:21px;min-height:50px}.narrow footer{left:24px;right:24px;height:58px;gap:7px}.narrow footer .credit{font-size:13px;max-width:300px}.narrow footer button{padding:8px 6px;font-size:16px}
.narrow #page .station{height:657px;justify-content:space-around}.narrow #page .timeline{flex-wrap:wrap;justify-content:center;gap:18px}.narrow #page .timeline input{width:438px}.narrow #page .timeline button{font-size:17px}.narrow #page .shares,.narrow #page .works{height:290px;display:flex;flex-direction:column;align-items:stretch;gap:15px;justify-content:center}.narrow #page .works>.between:first-child{flex-wrap:wrap;gap:20px}.narrow #page .shares>div{text-align:center!important}.narrow #page .works .small{font-size:12px}
.narrow #page .compare7{grid-template-columns:1fr;height:820px}.narrow #page .below7{height:180px;padding:12px;gap:12px}.narrow #page .board{margin-top:0;height:825px}.narrow #page .proof{height:auto;flex-wrap:wrap}.narrow #page .auxbox{flex-wrap:wrap;min-height:220px}.narrow #page .auxbox>div:has(input){flex-basis:250px!important}.narrow #page .expression{margin:0 auto;width:max-content;max-width:100%}.narrow #page .exercise{height:310px;grid-template-columns:73px 1fr;row-gap:20px}.narrow #page .exercise>div:last-child{grid-column:2;flex-direction:row;height:65px;align-items:center}.narrow .grid{grid-template-columns:repeat(3,1fr);gap:21px}.narrow .index .thumb{height:146px}.narrow .index .mini{transform:scale(.172)}.narrow .macro{width:730px}.narrow .microbody{flex-direction:column;height:875px;justify-content:space-evenly}.narrow .callout{display:none}
.narrow #page button,.narrow .drawer button{min-height:42px;font-size:17px}.narrow #page .digit{width:43px;height:51px;font-size:27px}.narrow #page .gasrow{height:55px}.narrow #page .headrow{height:34px}
@media(pointer:coarse){input[type=range]::-webkit-slider-thumb{height:24px;width:24px}}
#stage{position:fixed}html,body{width:100%;-webkit-text-size-adjust:100%;text-size-adjust:100%}.narrow #page header{padding-top:20px}.narrow #page .board{height:870px}.narrow #page .content{display:flow-root}.narrow #page .intro{width:100%}
.p19 .padded>.between:first-child{flex-wrap:wrap;gap:4px;font-size:15px}.p19 .padded>.between:first-child button{font-size:14px;padding:6px 10px}
.p17 .plot svg,.p14 .plot svg{max-height:91%}.p21 .samples .group{gap:5px}

#page{touch-action:none}#layer .drawer{touch-action:pan-y}.p1.arrive{animation:none}.narrow #page .chapter{height:157px}.narrow #page .chapter .circle{min-height:20px}.narrow #page .overviewline{height:68px}.narrow #page .timeline button{min-height:54px}.narrow #page .digit{min-width:40px;min-height:55px}.narrow .baraxis+.mono{white-space:nowrap}.narrow #page .window .readout{font-size:26px}

.conditions{justify-content:center;align-items:center;gap:2px}.conditions b{margin-bottom:0}.conditions svg{width:150px;max-width:100%}.conditions span{font-size:15px}.angleIntro{justify-content:space-between}.miniFlow{width:168px}.miniFlow svg{width:100%}.miniFlow .small{font-size:12px;line-height:1.2}.angleIntro .formula{padding:0 15px;border-left:1px solid var(--line)}
.narrow .conditions svg{width:93px}.narrow #page .samples .group{gap:2px}.narrow #page .samples button{font-size:15px;padding:8px 4px}
.expression .frac [data-id=plus]{margin:0 .16em}.narrow #page .chapterNo{font-size:96px}

/* Full viewport, independent of the existing 1280 × 720 / 760 × 1320 artboards. */
#jt-room{position:fixed;inset:0;z-index:30;overflow:hidden;touch-action:none;cursor:pointer;outline:0;user-select:none;background:#0d0d0d;--r:#ff4f1f;--w:#eeede8;--b:#0d0d0d;color:var(--w)}
#jt-room .jt-space{position:absolute;inset:0;perspective:var(--f);perspective-origin:var(--ox,50%) var(--oy,50%);pointer-events:none}
.jt-wall,.jt-rear{position:absolute;backface-visibility:hidden;background:var(--b)}
.jt-wall{outline:1px solid var(--b);will-change:transform}
.jt-wall svg,.jt-ring svg{width:100%;height:100%;overflow:hidden}
.jt-top,.jt-bottom{left:0;width:100%;height:var(--d)}
.jt-l,.jt-r{top:0;width:var(--d);height:100%}
.jt-top{top:0;transform-origin:50% 0;transform:translateZ(var(--z)) rotateX(-90deg)}
.jt-bottom{bottom:0;transform-origin:50% 100%;transform:translateZ(var(--z)) rotateX(90deg)}
.jt-l{left:0;transform-origin:0 50%;transform:translateZ(var(--z)) rotateY(90deg)}
.jt-r{right:0;transform-origin:100% 50%;transform:translateZ(var(--z)) rotateY(-90deg)}
.jt-rear{inset:0;transform:translateZ(calc(var(--z) - var(--d)));overflow:hidden;will-change:transform;box-shadow:inset 0 0 0 2px #090909}
.jt-instrument{position:absolute;inset:0;overflow:hidden;background:radial-gradient(circle,#60605c77 1px,transparent 1.5px) center/17px 17px,radial-gradient(ellipse at 50% 60%,#292927,transparent 67%)}
.jt-ring{position:absolute;left:50%;top:60%;height:calc(672 * var(--unit));width:calc(672 * var(--unit));transform:translate(-50%,-50%);opacity:.78}
.jt-ring svg{animation:jt-align 2.1s cubic-bezier(.22,.66,.21,1) both}
.jt-bar{position:absolute;left:3.2%;right:3.2%;top:0;display:flex;justify-content:space-between;align-items:center;height:10.2%;border-bottom:calc(2 * var(--unit)) solid #67665f;font:600 calc(29 * var(--unit))/1.15 var(--sans);letter-spacing:.05em}
.jt-bar span:first-child{font:600 calc(31 * var(--unit))/1 var(--mono);display:flex;align-items:center;gap:.6em}
.jt-bar b{display:inline-block;width:.92em;height:.85em;transform:skew(-12deg);background:linear-gradient(to right,var(--r) 0 42%,transparent 42% 58%,var(--r) 58% 100%)}
.jt-headline,.jt-engine,.jt-enter{position:absolute;left:50%;translate:-50% -50%;text-align:center}
.jt-headline{top:22.6%;font:900 calc(120 * var(--unit))/1.16 var(--sans);letter-spacing:.06em;text-indent:.06em;white-space:nowrap;color:var(--w)}
.jt-engine{top:59%;width:calc(756 * var(--u));height:calc(378 * var(--u));isolation:isolate}
.jt-engine>svg{width:100%;height:100%;--white:#121211;--soft:#c6c4bc;--fill:#272724;--ink:#eeede8;--paper:#0d0d0d;--signal:#ff6840}
.jt-enter{top:90.2%;font:700 calc(38 * var(--unit))/1.1 var(--sans);display:flex;align-items:center;justify-content:center;gap:.64em;white-space:nowrap;letter-spacing:.09em;padding:.32em .22em .46em;border-bottom:calc(3 * var(--unit)) solid var(--r);background:var(--b)}
.jt-enter span{color:var(--r);font:700 1.35em/1 var(--sans);animation:jt-cue 2.4s ease-in-out infinite}
#jt-room:focus-visible .jt-enter{outline:2px dashed var(--w);outline-offset:7px}
.jt-v-value{display:none}
#jt-room.is-portrait .jt-v-value{display:block}
#jt-room.is-portrait .jt-h-value{display:none}
#jt-room.is-portrait .jt-meter{transform:translateY(52px) scaleY(.51);transform-origin:415px 270px}
#jt-room.is-portrait .jt-bar{height:12%;font-size:4.6vw}
#jt-room.is-portrait .jt-bar span:first-child{font-size:4.8vw}
#jt-room.is-portrait .jt-headline{top:28%;font-size:19.5vw;letter-spacing:.025em}
#jt-room.is-portrait .jt-ring{width:128vw;height:128vw;top:55%}
#jt-room.is-portrait .jt-engine{width:min(98vw,78vh);height:min(49vw,39vh);top:56%}
#jt-room.is-portrait .jt-enter{top:80.8%;font-size:6.6vw}
#jt-room .jt-shutter{position:absolute;inset:0;background:var(--b);animation:jt-curtain .58s .54s cubic-bezier(.78,0,.19,1) both;display:grid;place-items:center}
.jt-mark{display:grid;width:clamp(45px,7vmin,72px);aspect-ratio:1;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:6%}
.jt-mark b{background:var(--w);animation:jt-pixel .15s calc(var(--k)*47ms) cubic-bezier(.19,.69,.32,1) both}
.jt-mark b:nth-child(5){background:var(--r)}
#jt-room.in-flight .jt-shutter,#jt-room.docked .jt-shutter,#jt-room.docked .jt-wall{display:none}
#jt-room.docked{background:transparent}
#jt-room.docked .jt-rear{box-shadow:none}
#stage.jt-waiting #page.p1 .blueprint,#stage.jt-waiting #page.p1 .jacket{animation-play-state:paused}
#stage.jt-landing #page.p1 .intro,#stage.jt-landing #page.p1 .jt-actions,#stage.jt-landing footer,#stage.jt-landing #progress{animation:jt-unfold .31s .51s ease-out both}
#stage.jt-landing #page.p1 .plate{animation:jt-unfold .18s .65s ease-out both}
#page.p1 .hero{width:max-content;white-space:nowrap}
#page.p1 .jt-actions{display:flex;align-items:center;gap:22px;position:absolute;left:0;bottom:46px}
#page.p1 .jt-actions button{padding:6px 0 8px;min-height:34px;background:none;border:0;border-bottom:1px solid var(--line);font-size:15px;letter-spacing:.04em;color:var(--soft)}
#page.p1 .jt-actions button:first-child{color:var(--ink);font-weight:700;border-bottom-color:var(--ink)}
#page.p1 .jt-actions button:hover{color:var(--ink);border-bottom-color:#ff4f1f}
.narrow #page.p1 .jt-actions{bottom:25px;gap:38px}
.narrow #page.p1 .jt-actions button{font-size:23px;min-height:57px}
@keyframes jt-pixel{from{transform:scale(0)}to{transform:scale(1)}}
@keyframes jt-curtain{0%{transform:none}100%{transform:translateY(-102%);visibility:hidden}}
@keyframes jt-unfold{from{opacity:0}to{opacity:1}}
@keyframes jt-align{from{transform:rotate(-50deg)}to{transform:none}}
@keyframes jt-cue{0%,68%,100%{transform:none}83%{transform:translateX(.17em)}}
@media(prefers-reduced-motion:reduce){#jt-room .jt-shutter,.jt-flow{display:none}}
@media print{#jt-room,.jt-actions{display:none!important}}

/* The nine tiles carry through the initial HTTP fetch. Retain the static
   poster if JavaScript is disabled or the bundle cannot be loaded. */
@media (scripting:enabled){
 body:has(#first-frame)::before,body:has(#first-frame)::after{content:"";position:fixed;z-index:32;inset:0;background:#0d0d0d;animation:boot-fallback 0s 8s forwards!important}
 body:has(#first-frame)::after{--pitch:clamp(16px,2.5vmin,25px);width:calc(var(--pitch)*.84);aspect-ratio:1;height:auto;inset:50% auto auto 50%;transform:translate(-50%,-50%);background:#ff4f1f;--d:var(--pitch);--n:calc(-1 * var(--pitch));color:#eeede8;box-shadow:var(--n) var(--n),0 var(--n),var(--d) var(--n),var(--n) 0,var(--d) 0,var(--n) var(--d),0 var(--d),var(--d) var(--d)}
}
@keyframes boot-fallback{to{visibility:hidden}}
#jt-room.preparing .jt-shutter{animation-play-state:paused}
.draftRig,.waitingRig .readyRig{display:none}
.waitingRig .draftRig{display:inline}
@media(prefers-reduced-motion:reduce){#jt-room.preparing:not(.in-flight) .jt-shutter{display:grid}}

.jt-headline{font-size:calc(108 * var(--unit));letter-spacing:.016em;text-indent:0}
#jt-room.is-portrait .jt-headline{font-size:12.45vw;letter-spacing:.006em}
#jt-room.is-portrait .jt-bar{font-size:4vw}

/* Instrument panels. The stage and its index miniatures share one print grid. */
:root,body.dark {
 --accent:#ff4f1f;--stock:#eeede8;--carbon:#0d0d0d;--paper:#0d0d0d;--ink:#eeede8;--white:#121211;
 --soft:#c6c4bc;--line:#42423f;--fill:#272724;--dim:#1c1c1b;--dot:#2e2e2b;--signal:#ff6840;--rule:#76756e;
 --highlight:#392319;--warm:#e2e0d8;--plate:#161615;--edge:var(--accent);color-scheme:dark
}
body:not(.dark){--paper:#eeede8;--ink:#0d0d0d;--white:#f7f6ef;--soft:#42423f;--line:#bbb9b0;--fill:#dfddd5;--dim:#e9e7df;--dot:#c5c2ba;--signal:#b52f08;--rule:#67655e;--highlight:#ffd2bd;--warm:#242421;--plate:#e5e3da;color-scheme:light}
body{background:var(--paper)}
#stage,.mini{background:linear-gradient(90deg,transparent 49.94%,var(--dim) 50%,transparent 50.06%) top/100% 20px no-repeat,var(--paper)}
#stage:before,.mini:before{content:'';position:absolute;top:0;left:0;right:0;height:8px;background:linear-gradient(90deg,var(--accent) 0 17%,transparent 17%),repeating-linear-gradient(90deg,var(--rule) 0 1px,transparent 1px 10px)}
header{padding-top:32px;position:relative}
header h1{font-size:40px;font-weight:900;letter-spacing:-.025em;line-height:1.28;gap:17px}
header h1:before,.eyebrow:before{width:28px;height:33px;background:linear-gradient(90deg,var(--accent) 0 41%,transparent 41% 58%,var(--accent) 58%);transform:skew(-14deg)}
header p{font-size:17px;margin:9px 0 0 2px;letter-spacing:.015em;max-width:924px}
header .corner{display:flex;align-items:flex-end;flex-direction:column;gap:9px;font-size:14px;line-height:1.35;padding:0;color:var(--ink)}
.corner>span{font:600 14px/1.2 var(--mono);letter-spacing:.025em;color:var(--soft)}
.corner strong{background:var(--accent);color:var(--carbon);padding:6px 18px 6px 25px;font-weight:800;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
footer{font:500 13px/1.1 var(--sans);border-top:1px solid var(--line);bottom:2px;height:43px;letter-spacing:.045em}
footer .credit:before{background:var(--accent);width:9px;height:9px;margin-right:11px}
footer .mono{color:var(--ink);font-size:15px;letter-spacing:-.025em}#progress{background:var(--accent);height:4px}
button,input{font-family:var(--sans)}
button{border:1px solid var(--rule);font-weight:600;background:transparent;letter-spacing:.01em;transition:background .12s,color .12s,border-color .12s}
button:enabled:hover{background:var(--fill);color:var(--ink);border-color:var(--accent)}
button.sel,.samples button.sel:disabled,.samples button.sel:hover,button.major,.inverse{color:var(--carbon);background:var(--accent);border-color:var(--accent);box-shadow:none;font-weight:800}
button.major:hover,button.major:focus-visible{background:var(--ink);color:var(--white);opacity:1;border-color:var(--ink)}
button:disabled{opacity:.45}
button:focus-visible,input:focus-visible,[tabindex]:focus-visible{outline-color:var(--signal)}
input[type=range]{background:linear-gradient(var(--rule),var(--rule)) center / 100% 2px no-repeat}
input[type=range]::-webkit-slider-thumb{background:var(--accent);border:2px solid var(--carbon);outline:1px solid var(--accent);height:20px;width:16px}
input[type=range]::-moz-range-thumb{background:var(--accent);outline:1px solid var(--carbon)}
.panel{background:var(--white);border:1px solid var(--line)}
.two{gap:18px}
.two>.padded,.below7,.auxbox{background:var(--plate)}
.plot,.station,.miniExp,.proofPage .board,.macro{background:radial-gradient(var(--dot) .84px,transparent 1px) 50% 50%/16px 16px,var(--white)}
.plot,.station,.board,.barsbox{border-top:2px solid var(--edge)}
.plot figcaption{font-size:14px;color:var(--soft)}
.panel strong,.panel b{font-weight:750}
.label{font-weight:700;letter-spacing:.015em}
.readout{font-size:32px;letter-spacing:-.05em}
output{color:var(--signal);font-weight:600}
.window{border:1px solid var(--rule);border-left:5px solid var(--accent);background:var(--paper)}
.window .readout{color:var(--signal)}.obscure{font-weight:400;border-color:var(--line)}
.hint{border:0;border-left:5px solid var(--accent);background:var(--fill);font-size:15px}
.chip{background:var(--accent);border:1px solid var(--accent);color:#0d0d0d;padding:5px 9px;white-space:nowrap;letter-spacing:.02em}
.digit{background:var(--paper);border-color:var(--line);color:var(--ink)}
.digit:hover{background:var(--fill);color:var(--signal)}
.digit:before,.digit:after{left:6px;right:6px;background:var(--rule)}
.thermo{background:var(--accent);color:#0d0d0d}.thermo small{color:inherit}
#hud{padding:7px;background:var(--ink);color:var(--paper);border:0;box-shadow:0 9px 32px #0006}
#hud button{border-color:var(--rule);font-weight:700}
#hud button:hover{background:var(--accent);color:#0d0d0d}
#layer:not(:empty){background:#000a}
.drawer{border-left:6px solid var(--accent);background:var(--paper)}
.drawer h2,.index h2,.origBox h2,.confirm h2{font-size:25px;letter-spacing:-.02em;font-weight:900}
.drawer h3{color:var(--signal);border-color:var(--line);letter-spacing:.05em}
.drawer summary::marker{color:var(--signal)}.drawer details p{color:var(--soft)}
.drawer .chip{color:#0d0d0d}.drawer a{color:var(--signal)}
.index .thumb{border:1px solid var(--line)}.index .thumb:hover,.thumb.now{outline:2px solid var(--accent);outline-offset:0}
.thumb.now>span{background:var(--accent);color:#0d0d0d;font-weight:800}.thumb>span{font-size:12px}
.index .keyline{font:500 14px/1.4 var(--mono);color:var(--soft);border-top:1px solid var(--line);padding-top:10px}
.index .grid{gap:10px 12px}.index .thumb{height:134px}
.macro,.origBox,.confirm{border-top:5px solid var(--accent)}.lens{border-color:var(--accent)}
/* Chapter plates. The orange stock bends away toward the instrument window. */
.poster{isolation:isolate}
.posterFrame{position:absolute;inset:20px -33px 7px;overflow:hidden;z-index:-1;pointer-events:none;border:1px solid var(--line);background:radial-gradient(var(--dot) 1px,transparent 1.15px) center/17px 17px,var(--paper)}
.posterFrame:before{content:'';position:absolute;inset:0;background:var(--stock);clip-path:polygon(0 0,48% 0,43% 92%,0 92%)}
.posterFrame .fin{position:absolute;inset:0;background:var(--accent);clip-path:polygon(46.8% 0,48.2% 0,43.2% 92%,41.8% 92%)}
.posterMain .posterFrame:before{background:var(--accent)}
.posterMain .posterFrame .fin{background:var(--stock)}
.posterFrame .horizon{position:absolute;bottom:0;width:100%;height:8.5%;background:var(--accent);border-top:4px solid var(--paper)}
.posterMain .horizon{background:var(--stock)}
.posterFrame:after{content:'';position:absolute;bottom:0;left:45%;width:28%;height:7.8%;background:repeating-linear-gradient(114deg,#0d0d0d 0 10px,transparent 10px 19px);transform:skew(-22deg)}
.poster .intro{width:45%;align-self:stretch;display:flex;flex-direction:column;justify-content:center;padding:4px 0 40px 7px;color:var(--carbon)}
.poster .eyebrow{font-size:16px;letter-spacing:.07em;gap:12px;font-weight:800}
.poster .eyebrow:before{width:22px;height:24px}
.posterMain .eyebrow:before{background:linear-gradient(90deg,#0d0d0d 0 42%,transparent 42% 58%,#0d0d0d 58%)}
.posterMain .hero{font:900 97px/1.14 var(--sans);letter-spacing:-.05em;margin:43px 0 14px -5px}
.posterMain .subtitle{margin:0;border:none;font-size:28px;line-height:1.3;font-weight:800;padding:0;letter-spacing:0}
.posterMain .en{font:900 42px/.99 var(--sans);letter-spacing:-.038em;color:#0d0d0d;margin-top:28px}
.posterPart .chapterNo{display:flex;align-items:end;gap:14px;margin:32px 0 21px;color:var(--carbon)}
.posterPart .chapterNo b{font:900 138px/.95 var(--sans);letter-spacing:-.088em;margin-left:-6px}
.posterPart .chapterNo span{font:800 17px/1.2 var(--sans);letter-spacing:-.04em;border-bottom:6px solid var(--accent);padding:0 0 8px;margin:0 0 5px 5px}
.posterPart .intro h2{white-space:normal;max-width:456px;font:900 46px/1.22 var(--sans);letter-spacing:-.025em}
.posterPart .intro p{font-size:18px;line-height:1.65;font-weight:500;color:#252521;margin-top:20px}
.posterBottom{position:absolute;left:0;right:0;bottom:7px;height:51px;display:flex;align-items:center;justify-content:space-between;font:700 16px var(--sans);color:var(--carbon)}
.posterBottom b{font:700 20px/1 var(--mono);letter-spacing:.04em}
.posterArt{width:54%;height:89%;position:absolute;top:3%;right:-17px}
.posterArt:before,.posterArt:after{position:absolute;top:2%;color:var(--signal);font:22px/1 var(--mono);content:'+'}
.posterArt:before{left:3%}.posterArt:after{right:1%}
.posterArt .dialImprint{height:95%;width:97%;position:absolute;inset:0 0 0 auto;opacity:.9}
.posterArt .plate{width:100%;top:47%;right:0}
.posterAir .plate{width:96%;right:2.5%}
.plateLabel{position:absolute;bottom:3%;left:4%;right:2%;display:flex;justify-content:space-between;align-items:center;line-height:1;font-size:14px}
.plateLabel span{font:500 13px var(--mono);color:var(--signal)}
#page.p1 .jt-actions{left:7px;bottom:100px}
#page.p1 .jt-actions button{color:#0d0d0d;background:none;border-color:#712d17;font-weight:600}
#page.p1 .jt-actions button:first-child{color:var(--stock);background:var(--carbon);padding:10px 18px;border:0}
#page.p1 .jt-actions button:hover{background:var(--stock);color:#0d0d0d}
#page.p1 .jt-actions button:focus-visible{outline-color:#0d0d0d}
#page.p1 .intro{padding-bottom:96px}
.arrive .posterFrame:before,.arrive .posterFrame .fin{animation:press-plate .56s cubic-bezier(.2,.76,.25,1) both}
.jt-landing .posterFrame{animation:jt-unfold .48s .25s both}
@keyframes press-plate{from{translate:-43% 0}to{translate:none}}
/* Laboratory ledger, experimental stations, signs and outcomes. */
.overview{justify-content:flex-start;padding-top:9px}
.samples th{background:var(--stock);color:var(--carbon);border-color:#aaa9a0;font-weight:800}
.samples td{height:67px}.samples .delta{border-left:3px solid var(--accent)}
.samples th.delta{background:var(--accent);color:var(--carbon)}
.sample b{font-size:23px;letter-spacing:-.04em}.samples .group{gap:4px}
.samples td button:not(.sel){border-color:var(--line)}
.samples td .group button.sel{border-color:var(--accent)}
.conditions svg line:last-of-type{stroke:var(--accent)}
.overviewline{height:72px}
.cards{gap:0;border-block:1px solid var(--rule)}
.cards .chapter,.cards.final section{border:none;border-right:1px solid var(--rule);background:var(--paper)}
.cards .chapter:last-child,.cards.final section:last-child{border-right:none}
.cards .chapter{height:187px;padding:15px 20px 0}
.chapter .mono{color:var(--signal);font-size:15px}.chapter:hover,.chapter.done{background:var(--dim)}
.cards .chapter h3{font-size:25px;font-weight:900;letter-spacing:-.015em;margin:7px 0}
.cards .chapter .circle{color:var(--signal)}
.chapter>div:last-child{border-top:1px solid var(--line)}
.chapter>div:last-child .mono{font-size:13px}
.cards.final h3{font-weight:800;font-size:19px;line-height:1.4}
.final small{color:var(--signal)}.p21 .delta b{font-size:17px}
.p21 .samples .group{gap:4px}.p21 .samples .group button{min-width:73px}
.endrow b{color:var(--signal)}
.labtop{border-bottom:1px solid var(--line);padding-bottom:6px;height:43px}
.station>.rig{margin:6px 0}
.station .piston:hover rect:last-child{stroke:var(--accent)}
.timeline{border-top:1px solid var(--line);padding-top:8px}
.timeline button{min-height:36px}.timeline button.sel svg{--ink:#0d0d0d;--white:#eeede8;--fill:#b7b5ae}
.shares,.works{background:var(--plate);border-top:1px solid var(--line)}
.shares .big b{color:var(--signal)}
.shares>div:nth-child(2){border:solid var(--rule);border-width:0 1px;padding-inline:26px}
.works .baraxis b:last-child{background:var(--accent)}
.boardhead{margin-bottom:10px}
.segments .sel,.segments button.past,.segments button{color:var(--signal);border:0;height:32px;width:37px;background:linear-gradient(var(--line),var(--line)) center/32px 6px no-repeat}
.segments button.sel,.segments button.sel:hover{background:linear-gradient(var(--accent),var(--accent)) center/32px 12px no-repeat}
.segments button.past{background:linear-gradient(var(--soft),var(--soft)) center/32px 6px no-repeat}
.segments button:enabled:hover{background:linear-gradient(var(--accent),var(--accent)) center/32px 8px no-repeat}
.expression [data-id].hot{background:var(--highlight);box-shadow:0 3px var(--signal);color:var(--signal)}
.proofPage .proof{border-top:1px solid var(--line);align-self:stretch;margin:0 0 15px;padding:14px 0 0;height:108px}
.partial[data-tip]:hover,.partial[data-tip]:focus{background:var(--highlight);color:var(--signal)}
#tip{background:var(--stock);border-block:2px solid var(--accent);color:var(--carbon)}
.compare7 .padded{border-top:4px solid var(--accent)}.compare7 .padded:first-child{border-color:var(--rule)}
.compare7 .padded>.between:first-child b{font-size:22px;font-weight:900}
.compare7 .padded strong{color:var(--signal)}
.miniExp{border-block:1px solid var(--line)}
.angleIntro .formula,.tri .math,.formula{font-variant-numeric:lining-nums}
.tri>div:last-child{color:#0d0d0d;background:var(--accent)}
.tri>div:last-child output{color:inherit}
.tri output{color:var(--ink)}
.gasrow{letter-spacing:0}
.gasrow.chosen{background:var(--highlight);box-shadow:inset 5px 0 var(--accent)}
.gasrow:not(.chosen) output{color:var(--ink)}
.gasrow.locked{outline-color:var(--signal)}
.gasrow.chosen:not(.locked) .signed b{background:var(--accent)}
.p20 .exercises{gap:0;border-bottom:1px solid var(--line)}
.p20 .exercise{height:174px;border:0;border-top:1px solid var(--rule);background:var(--paper);grid-template-columns:116px 1fr auto;padding:20px 12px}
.p20 .qno{color:var(--signal);font:900 73px/.98 var(--sans);letter-spacing:-.07em}
.p20 .exercise h3{font-size:23px;font-weight:800;line-height:1.35}
.explain b{color:var(--signal)}
/* The portrait board retains the keyboard and touch targets. */
.narrow #page header{padding-top:25px}
.narrow #page header .corner{display:flex;align-items:center;justify-content:space-between;flex-direction:row;margin-bottom:14px}
.narrow #page header .corner span{font-size:17px}
.narrow #page header h1{font-size:35px;gap:11px}
.narrow #page header p{line-height:1.45;font-size:19px}
.narrow #page .poster{display:block}
.narrow #page .posterFrame{inset:18px -10px 8px}
.narrow #page .posterFrame:before{clip-path:polygon(0 0,100% 0,100% 40%,0 44%)}
.narrow #page .posterFrame .fin{clip-path:polygon(0 42.6%,100% 38.6%,100% 40.2%,0 44.2%)}
.narrow #page .posterFrame .horizon{height:7%}
.narrow #page .posterFrame:after{height:6.6%;width:16%;left:61%}
.narrow #page .posterMain .posterFrame:after{left:52%}
footer .speaker::before{content:'　·　'}
.narrow footer .credit{font-size:16px;line-height:1.36;max-width:324px;letter-spacing:0}
.narrow footer .speaker{display:block;padding-left:20px}
.narrow footer .speaker::before{content:none}
.narrow #page .intro,.narrow #page.p1 .intro{padding:26px 16px 0;height:458px;display:flex;width:100%;align-items:flex-start;justify-content:flex-start}
.narrow #page .intro .eyebrow{margin-top:14px;font-size:21px}
.narrow #page .intro .chapterNo{margin:30px 0 19px}
.narrow #page .chapterNo b{font-size:108px}.narrow #page .intro h2{font-size:44px}
.narrow #page .intro p{font-size:22px;margin-top:15px;line-height:1.5}
.narrow #page.p1 .hero{margin:24px 0 6px;font-size:87px}
.narrow #page.p1 .subtitle{font-size:27px}
.narrow #page.p1 .en{display:flex;font-size:25px;gap:6px;margin-top:19px}
.narrow #page .en br{display:none}
.narrow #page.p1 .jt-actions{left:16px;top:379px;bottom:auto;gap:22px}
.narrow #page.p1 .jt-actions button{font-size:21px}
.narrow #page .posterArt{width:100%;top:44%;height:48%;right:0}
.narrow #page .posterArt .plate{position:absolute;top:47%;right:0;transform:translateY(-50%)}
.narrow #page .posterBottom{height:80px;bottom:8px;font-size:17px}
.narrow #page .posterArt .plateLabel{font-size:18px}
.narrow #page .overview{padding-top:0}
.narrow #page .cards{gap:0}
.narrow #page .chapter{border-right:0;border-bottom:1px solid var(--line);height:182px}
.narrow #page .final section{border-right:0;border-bottom:1px solid var(--line);height:150px}
.narrow #page .cards .chapter h3{margin:0}
.narrow #page .chapter>div:last-child{bottom:8px}
.narrow #page .labtop{height:66px}
.narrow #page .shares>div:nth-child(2){border:none}
.narrow #page .proof{height:204px}
.narrow #page .exercise{height:320px;grid-template-columns:97px 1fr;padding:26px 12px;row-gap:17px}
.narrow #page .exercise .qno{font-size:62px}
.narrow #page .exercise>.spread:last-child{grid-column:2}
.narrow #page .segments button{min-height:34px}
.narrow #page.p21 .samples .group{gap:1px}
.narrow #page.p21 .samples .group button{min-width:0}
.narrow #page.p21 .sample b,.narrow #page.p2 .sample b{font-size:17px}

/* Maintain contrast on the black and orange press, including selected states. */
.poster .intro h2{max-width:440px}
.poster .intro p{max-width:452px}
.narrow #page .poster .intro h2,.narrow #page .poster .intro p{max-width:none}
.narrow #page.p15 .intro .chapterNo{margin:21px 0 14px}
.narrow #page.p15 .intro h2{font-size:42px;line-height:1.15}
.narrow #page.p1 .en{display:block;word-spacing:3px}
.narrow #page .poster .plateLabel span{font-size:15px}
.preset button.sel small,.preset button.sel:hover small,.preset button.sel:hover{background:var(--accent);color:var(--carbon)}
.preset button.sel small{font-weight:700}
.p20 .exercise{height:171px}
.p20 .exercise>div:first-of-type{height:auto;gap:10px;min-height:80px}
.p20 .exercise .explain{min-height:24px}
#page .board .row .chip{flex:none}
.narrow #page .chapter .between:first-child .circle{height:28px;min-height:28px}
.narrow #page .chapter p{line-height:1.35}
.narrow #page .chapter>div:last-child{padding-top:4px}
.narrow #page.p20 .exercise>div:first-of-type{min-height:110px;gap:17px}
.narrow #page.p20 .exercise .explain{font-size:20px}
.narrow .index .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.narrow .index .keyline{font-size:16px}
.narrow #page.p18 .c3-result .readout,.narrow #page.p19 .c3-result .readout{letter-spacing:0}

/* Diagram enlargements stay in the lesson, with the controls outside the scrollport. */
.enlargeable{cursor:zoom-in}
#layer .origBox{width:914px;max-width:94%;padding:20px 24px}
#layer .figure-window{height:506px;overflow:auto;overscroll-behavior:contain;touch-action:pan-x pan-y pinch-zoom;margin:12px auto;display:flex;align-items:safe center}
#layer .figure-window .original{width:100%;max-width:100%;height:100%;max-height:none;margin:0 auto;object-fit:contain;flex:none}
#layer .magnified{cursor:grab;display:block}
#layer .magnified:active{cursor:grabbing}
#layer .magnified .original{width:180%;height:auto;max-width:none}
#layer .origBox [aria-pressed=true]{background:var(--accent);color:var(--carbon)}
#stage.narrow #layer .origBox{padding:24px 18px}
#stage.narrow .origBox h2{font-size:23px}
#stage.narrow .origBox button{font-size:23px;min-height:64px;padding:10px 17px}
#stage.narrow .origBox small{font-size:21px}
#stage.narrow .figure-window{height:445px}
#stage.narrow .figure-window.magnified{height:948px}
#stage.narrow .magnified .original{width:270%}

/* Balance of the two terms. The zero remains in the same place across cases. */
.p16 .expression{min-height:119px;flex:1;font-size:37px!important}
.p16 .boardhead{height:54px;flex-shrink:0}
.coach-invite{background:var(--stock);color:var(--carbon);border-color:var(--stock)}
.bal-quick.auxbox{display:grid;grid-template-columns:1fr 1fr;gap:0;background:var(--plate);padding:0;flex:none;height:230px}
.bal-quick>div{height:100%;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:12px 28px}
.bal-quick>div+div{border-left:1px solid var(--line)}
.bal-split{display:grid;grid-template-columns:1fr 1fr 42px;align-items:center;font-size:18px}
.bal-split .partial{font:22px var(--math);justify-self:center}
.bal-split strong{font:italic 37px var(--math);color:var(--signal)}
.bal-split+.bal-split{border-top:1px solid var(--line);padding-top:12px}
.bal-caption{font:700 16px/1.4 var(--sans);color:var(--signal);letter-spacing:.025em}
.bal-equation{font:29px/1.5 var(--math)}
.bal-quick p,.bal-quick p .math{font-size:16px;line-height:1.65;color:var(--soft)}
.bal-quick p .math{font-size:20px;color:var(--ink)}
.bal-row{display:grid;grid-template-columns:90px 1fr 128px;align-items:center;gap:12px;line-height:1.1;width:100%;font-size:16px}
.bal-row output{text-align:right;font:600 18px var(--mono);letter-spacing:-.04em;color:var(--ink)}
.bal-row output small{font-size:14px;letter-spacing:-.03em}
.bal-track{height:26px;position:relative;background:linear-gradient(var(--rule),var(--rule)) center/100% 1px no-repeat,repeating-linear-gradient(to right,var(--line) 0 1px,transparent 1px 10%) center/100% 6px no-repeat}
.bal-track:before{content:'';position:absolute;top:-3px;bottom:-3px;left:50%;width:2px;background:var(--ink);transform:translateX(-1px);z-index:1}
.bal-track i{position:absolute;top:5px;bottom:5px;background:var(--ink)}
.bal-hot i{background:var(--accent)}.bal-hot output{color:var(--signal)}
.bal-out{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid var(--rule);font-size:21px}
.bal-out output{font:600 27px/1.25 var(--mono)}
.coach{margin:auto;width:1188px;height:651px;background:var(--paper);border:1px solid var(--rule);border-top:6px solid var(--accent);padding:0 30px;display:flex;flex-direction:column}
.coach-head{height:82px;flex-shrink:0}
.coach-head h2{font-size:31px;font-weight:900;letter-spacing:-.025em}
.coach-head h2:before{content:'∑';font:600 25px var(--math);margin-right:15px;color:var(--signal)}
.coach-tabs{display:flex;padding:0 0 18px;gap:0}
.coach-tabs button{flex:1;font-size:16px;min-height:43px;border-color:var(--line);border-right-width:0}
.coach-tabs button:last-child{border-right-width:1px}
.coach-body{display:grid;grid-template-columns:1fr 1.05fr;flex:1;min-height:0;gap:25px}
.coach-text,.coach-visual{max-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:17px}
.coach-text{padding-right:12px}
.coach-text p,.coach-visual p{font-weight:500;font-size:17px;line-height:1.6}
.coach-visual{background:radial-gradient(var(--dot) .8px,transparent .95px) center/15px 15px,var(--white);border:1px solid var(--line);padding:18px 29px}
.coach-visual .bal-caption{font-size:17px}
.coach-visual small{font-size:15px;line-height:1.45}
.coach-visual .bal-row small{font-size:14px}
.coach-sub{font:500 21px/1.24 var(--mono);letter-spacing:-.035em}
.coach-value{font:600 43px/1.25 var(--mono);letter-spacing:-.062em;color:var(--signal);white-space:nowrap}
.coach-value small{font:500 19px/1.25 var(--mono);color:var(--ink);letter-spacing:-.05em}
.coach-eq{font:30px/1.4 var(--math);color:var(--ink);border-left:5px solid var(--accent);padding-left:16px}
.coach-eq .partial{font-size:24px}
.coach-eq [data-tip]{cursor:default}
.coach-point{color:var(--signal)}
.coach-dial{width:100%;height:148px}.coach-dial text.lab{font-size:30px}
.coach-feedback{border-top:1px solid var(--rule);padding-top:13px}
.coach-switch{display:flex;gap:7px}.coach-switch button{flex:1;font-size:16px}
.coach-slide{display:flex;flex-direction:column;gap:10px;font-weight:700}
.coach-slide>span{display:flex;justify-content:space-between;align-items:center}
.coach-slide output{font:600 26px var(--mono)}
.coach-table>div{display:grid;grid-template-columns:1fr 1.38fr 1fr;padding:6px 12px;border-top:1px solid var(--line);font:500 16px var(--mono)}
.coach-table b{text-align:right;font-family:var(--sans)}
.coach-table .active{background:var(--accent);color:var(--carbon)}
.coach-foot{height:66px;flex-shrink:0;border-top:1px solid var(--line);margin-top:14px}
.narrow .coach{width:736px;height:1272px;padding:0 19px}
.narrow .coach-head{height:92px}.narrow .coach-tabs button{font-size:18px;height:52px}
.narrow .coach-body{grid-template-columns:1fr;grid-template-rows:auto 1fr;gap:22px}
.narrow .coach-text{padding:0;min-height:418px;gap:17px}
.narrow .coach-visual{padding:17px 24px;gap:18px}
.narrow .coach-text p,.narrow .coach-visual p,.narrow .coach-visual .bal-caption,.narrow .coach-table>div,.narrow .coach-slide{font-size:21px}
.narrow .coach-visual small,.narrow .coach .bal-row,.narrow .coach .bal-row output,.narrow .coach button{font-size:19px}
.narrow .coach .bal-row{grid-template-columns:106px 1fr 146px}
.narrow .coach button{height:56px}.narrow .coach-foot{height:108px}
.narrow .coach-foot small{font-size:17px;max-width:392px}
.narrow .coach-dial{height:211px}
.narrow #page.p16 .board{height:932px;padding:0 18px}
.narrow #page.p16 .boardhead{height:84px}.narrow #page.p16 .expression{min-height:144px}
.narrow #page.p16 .bal-quick{grid-template-columns:1fr;height:578px;margin-inline:-18px;gap:0;grid-template-rows:1fr 1fr;min-height:0}
.narrow #page.p16 .bal-quick>div{border-left:none;padding:17px 24px}
.narrow #page.p16 .bal-quick>div+div{border-top:1px solid var(--rule)}
.narrow #page.p16 .bal-quick p,.narrow .bal-caption,.narrow #page.p16 .bal-row{font-size:20px}
.narrow .bal-split .partial{font-size:26px}
.narrow #page.p16 .board .exprnote{font-size:20px}
.narrow #page.p16 .bal-quick button{font-size:21px}
.narrow #page.p16 .hint{font-size:16px}

/* Reading a derivative from a tangent, then using the same pressure difference. */
.bal-split{grid-template-columns:1fr 1fr 74px}
.bal-split strong{font-size:30px;white-space:nowrap;justify-self:end}
.bal-split .partial{justify-self:start}
.bal-quick .bal-equation{white-space:nowrap}
.bal-quick .bal-equation .partial{font-size:22px}
.bal-quick .bal-caption+.group{gap:12px}
.coach-body{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-rows:minmax(0,1fr)}
.coach-text,.coach-visual{min-width:0;min-height:0}
.coach-text{gap:14px}.coach-visual{gap:10px;padding:13px 25px}
.coach[data-part="0"] .coach-visual{gap:8px}
.coach[data-part="3"] .coach-visual{gap:9px}
.coach-table>div{padding-block:5px}
.coach-dial,.coach-slopes,.coach-arrow,.coach-rig{flex-shrink:1;min-height:56px;width:100%}
.coach-slopes{height:89px}.coach-arrow{height:89px}
.coach-rig{display:grid;grid-template-columns:110px 1fr 110px;align-items:center;text-align:center;height:92px;color:var(--soft);font-size:15px}
.coach-rig>svg{width:100%;height:100%;min-width:0;min-height:0}
.coach-rig b{display:block;font:600 21px var(--mono);color:var(--ink)}
.coach-rig>div:last-child b,.coach-sub strong{color:var(--signal)}
.coach:focus{outline:none}
.coach-sub{font-size:20px}
.coach-slide input{height:36px}
.coach-slide input::-webkit-slider-thumb{height:26px;width:20px}
.coach .coach-switch button.sel:hover,.coach .coach-tabs button.sel:hover{background:var(--accent);color:var(--carbon)}
.narrow .coach-body{grid-template-columns:100%;grid-template-rows:auto minmax(0,1fr)}
.narrow .coach-visual,.narrow .coach[data-part="0"] .coach-visual,.narrow .coach[data-part="3"] .coach-visual{gap:13px;padding:15px 23px}
.narrow .coach-arrow,.narrow .coach-slopes,.narrow .coach-rig{height:115px}
.narrow .coach-rig{grid-template-columns:125px 1fr 125px;font-size:19px}
.narrow .coach-slide input{height:48px}
.narrow .coach-slide input::-webkit-slider-thumb{height:39px;width:28px}
.narrow .coach-sub{font-size:24px}
.narrow .coach .coach-switch button{font-size:21px}
.narrow .coach-body .coach-text{gap:13px}
.narrow .coach .coach-tabs button{padding-inline:9px}
.narrow .coach-foot .group button{padding:5px 10px}
.narrow #page .boardhead .group button{padding-inline:9px}
.narrow #page .boardhead .segments button{padding:0;width:32px}

/* A single visual convention: current values and moving construction lines in signal ink. */
.c3-cursor{color:var(--signal)}
.c3-b b{color:var(--signal);font-size:1.18em;font-weight:700}
.c3-sum{display:grid;grid-template-columns:1fr .16fr 1fr .16fr 1.28fr;align-items:center;padding:11px 0 10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);text-align:center}
.c3-sum small{font-size:14px;white-space:nowrap}
.c3-sum i{font:24px var(--math)}
.c3-sum b{display:block;font-size:22px;line-height:1.4}
.c3-sum>div:nth-child(3) b{color:var(--signal)}
.p17 .padded>.group>button{flex:1}
.c3-pair{display:grid;grid-template-columns:1.17fr 1fr;gap:10px;align-items:center;text-align:center;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:5px 0}
.c3-pair>div+div{border-left:1px solid var(--line)}
.c3-pair small{display:block;font-size:14px}
.c3-pair .tinyRig,.c3-pair>div>svg{width:100%;height:90px}
.p19 svg[data-drag="temp"]{cursor:ns-resize}
:is(.p18,.p19) .c3-result.window{padding:10px 12px}
:is(.p18,.p19) .c3-result.window .readout{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;white-space:nowrap}
.c3-result .readout>div{display:flex;align-items:baseline;gap:7px;font:20px/1.2 var(--math)}
.c3-result .readout b{font-size:20px;letter-spacing:-.018em}
.narrow #page .c3-result .readout b{font-size:23px}
.narrow #page .c3-result .readout>div{font-size:24px}
.narrow #page:is(.p17,.p18,.p19) .two>.padded{padding:14px 20px}
.narrow #page .c3-pair .tinyRig,.narrow #page .c3-pair>div>svg{height:80px}
.narrow #page .c3-sum{padding:7px 0}
.narrow #page .c3-sum small,.narrow #page .c3-pair small{font-size:17px}

.c3-result .readout>div{letter-spacing:0;gap:5px;font-size:19px}
.c3-result .readout b{font-family:var(--sans);font-size:19px}

/* Long-press controls live outside the scaled 1280/760px teaching stage. */
#page,#foot,#jt-room,#jt-wheel-mask{-webkit-touch-callout:none;-webkit-user-select:none}
#foot{touch-action:none}
#jt-wheel-mask{
 position:fixed;inset:0;z-index:60;overflow:hidden;touch-action:none;user-select:none;
 background:rgba(0,0,0,.215);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);
 animation:jt-soften .14s ease-out
}
body.dark #jt-wheel-mask{background:rgba(0,0,0,.38)}
.jt-wheel-area{
 position:absolute;
 top:calc(env(safe-area-inset-top,0px) + 10px);bottom:calc(env(safe-area-inset-bottom,0px) + 10px);
 left:calc(env(safe-area-inset-left,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);
 container-type:size
}
#jt-wheel{
 --disk:#fff;--cut:#dededc;--hub:#f6f6f5;--fg:#101010;--num:#484848;
 position:absolute;width:min(244px,62vmin);width:min(244px,62vmin,100cqw,100cqh);aspect-ratio:1;
 border-radius:50%;color:var(--fg);background:var(--disk);isolation:isolate;
 box-shadow:0 0 0 1px #0001,0 4px 12px #0001,0 14px 42px #0002;animation:jt-wheel-in .17s cubic-bezier(.18,.75,.34,1)
}
.dark #jt-wheel{--disk:#1c1d1c;--cut:#464745;--hub:#282927;--fg:#fafaf7;--num:#ebebe4;box-shadow:0 0 0 1px #fff3,0 12px 36px #0007}
#jt-wheel::before,#jt-wheel::after{content:"";position:absolute;background:var(--cut);height:1px;left:0;top:calc(50% - .5px);width:100%;transform:rotate(45deg);pointer-events:none}
#jt-wheel::after{transform:rotate(-45deg)}
#jt-wheel button{
 position:absolute;inset:0;min-height:0;min-width:0;padding:0;margin:0;display:flex;align-items:center;justify-content:center;
 color:inherit;font:600 clamp(12px,3.7vmin,15px)/1.1 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
 border:0;background:none;outline:none;translate:none;border-radius:50%;touch-action:none;-webkit-tap-highlight-color:transparent;
}
#jt-wheel [data-wheel=g]{clip-path:polygon(0 0,100% 0,50% 50%)}
#jt-wheel [data-wheel=q]{clip-path:polygon(100% 0,100% 100%,50% 50%)}
#jt-wheel [data-wheel=d]{clip-path:polygon(100% 100%,0 100%,50% 50%)}
#jt-wheel [data-wheel=n]{clip-path:polygon(0 100%,0 0,50% 50%)}
#jt-wheel [data-wheel] span{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;pointer-events:none;transform:translate(-50%,-50%)}
#jt-wheel [data-wheel=g] span{left:50%;top:18%}
#jt-wheel [data-wheel=q] span{left:82%;top:50%}
#jt-wheel [data-wheel=d] span{left:50%;top:82%}
#jt-wheel [data-wheel=n] span{left:18%;top:50%}
#jt-wheel svg{width:1.55em;height:1.55em;stroke:currentColor;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round;fill:none;color:inherit}
#jt-wheel button.jt-wheel-center{inset:35.75%;background:var(--hub);color:var(--num);border:1px solid var(--cut);font:500 clamp(10px,3vmin,12px)/1 var(--mono);z-index:2}
#jt-wheel button:is(.aim,:active,:focus-visible):not(.jt-wheel-center){background:var(--fg);color:var(--disk)}
#jt-wheel button.jt-wheel-center:active{background:var(--cut)}
@keyframes jt-wheel-in{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}
@keyframes jt-soften{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){#jt-wheel-mask,#jt-wheel{animation:none}}

/* Keep the back-wall model and P01 in the same 2:1 projection. Marks
   intentionally extend into the empty space inside the degree ring. */
.posterArt .plate>.sf-machine,.posterArt .plate>.sf-marks{width:100%;aspect-ratio:2;display:block}
.posterArt .plate>.sf-marks{position:absolute;inset:0;overflow:visible;pointer-events:none}
.sf-machine{overflow:hidden;isolation:isolate}
.sf-marks text{fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:7;stroke-linejoin:round}
.sf-marks .sf-label{font:650 30px/1 var(--sans);letter-spacing:.025em}
.sf-marks .sf-symbol{font:italic 48px/1 var(--math)}
.sf-marks .sf-index{font:normal 28px/1 var(--math),var(--sans)}
.sf-wheel{transform-box:view-box;transform-origin:820px 430px;animation:sf-rotate 5.6s linear infinite}
.sf-machine .sf-trace{animation:sf-pulse 1.14s linear infinite;opacity:.96}
.sf-machine .sf-casing{opacity:.38}
.sf-machine .jacket{animation:sf-reveal 4s both}
.sf-machine .blueprint{animation:sf-drawing 1.45s both}
.p3 .sf-trace{animation-delay:-.3s}
.p8 .sf-trace{animation-delay:-.7s}
#stage.jt-waiting #page.p1 .sf-wheel{animation-play-state:running}
.posterReactor .plate>svg{width:100%;height:auto;max-height:476px}
.narrow #page .posterReactor .plate>svg{max-height:480px}
.narrow #page.p15 .posterBottom{font-size:16px}
#first-frame p{margin-top:12px;font-size:20px}
@keyframes sf-rotate{to{transform:rotate(1turn)}}
@keyframes sf-pulse{to{stroke-dashoffset:-200}}
@keyframes sf-reveal{0%{opacity:.38}30%,47%{opacity:1}90%,100%{opacity:0}}
@keyframes sf-drawing{0%{opacity:0}24%,42%{opacity:.87}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.sf-machine .sf-trace,.sf-machine .sf-casing{display:none}}
@media print{.sf-machine .sf-trace,.sf-machine .jacket,.sf-machine .blueprint{display:none}}

.flowArt text{font-size:26px}.flowArt .lab{font:700 25px var(--sans)}.flowArt .var{font-size:36px}
.flowArt [data-a]{cursor:pointer}.flowArt [data-drag]{cursor:grab}.flowArt [data-drag]:active{cursor:grabbing}
.flowArt [data-a]:hover{color:var(--signal)}
.flowSamples{justify-content:center}.flowSamples output{color:var(--ink);min-width:72px;text-align:center;font-size:21px}.flowSamples output+output{border-left:1px solid var(--rule)}
.flowData{min-height:32px;border-bottom:1px solid var(--line);font-size:17px}.flowData output{font-size:20px}
.flowCtrl .drum{gap:4px}.flowCtrl .digit{height:44px;font-size:25px;width:28px}
.flowCtrl .drum small{font-size:13px}.flowCtrl .edit{padding:2px 7px}
.flowCtrl .label{font-size:16px}
.flow-macro{height:355px;padding:20px}.flow-macro svg{height:100%;width:100%}
.flow-macro .micro-dot{animation:microFlow 1.6s linear infinite}
@keyframes microFlow{0%{transform:translateX(0);opacity:0}15%,85%{opacity:1}100%{transform:translateX(60px);opacity:0}}
.explain18{display:flex;flex-direction:column;justify-content:space-around;height:100%;padding:45px 90px;font-size:22px;line-height:1.7}
.explain18 button{align-self:flex-start}.explain18 .formula{font:42px var(--math);color:var(--signal)}
.p17 .plot svg{height:430px}.sfFig{width:890px}.sfFig .original{filter:none}.sfFig .original svg{height:100%;width:100%}
.sfFig .magnified .original svg{height:auto}
#layer .sfFig .figure-window{background:var(--paper)}
#layer .sfFig .magnified .original:has(.reactorArt){width:130%}
#layer .coach-foot{min-height:78px;display:flex;align-items:center}
[data-drag=area],[data-drag=temp]{cursor:ns-resize}
.narrow #page .flowSamples{gap:0}.narrow #page .flowSamples output{font-size:17px;min-width:53px}
.narrow #page .flowData output{font-size:21px}.narrow #page .flowCtrl .digit{height:40px}
.narrow #page .flowCtrl .label{font-size:19px}
.narrow #page .flowCtrl input[type=range]{height:24px}
.narrow #page .explain18{padding:35px;font-size:26px}.narrow #page .padded .hint{font-size:18px}
.narrow #page .flowCtrl #num{max-width:160px}
.narrow #page .plot figcaption{font-size:16px}.flowCtrl #num{width:100px}
#layer .origBox:has(.flow-macro){width:920px}#layer .flow-macro+p{margin:17px 0}
.p20 .exercise .explain{font-size:16px}
@media(prefers-reduced-motion:reduce){.micro-dot{animation:none!important}}
.two>.panel{min-height:0}.two{grid-template-rows:minmax(0,1fr)}.p18 .plot svg{max-height:436px}
#stage.narrow .credit .backTopic{padding:0 2px;font-size:17px;line-height:1.2}
#stage.narrow .credit .speaker{line-height:1.12;font-size:14px}
#stage.narrow #page.p18 .plot svg{height:426px}
#page .flowArt [data-a]{touch-action:manipulation}
#page .padded .group{max-width:100%}

@media(prefers-reduced-motion:no-preference){
 .reactorArt line[stroke-dasharray="16 8"]{animation:gasTravel .58s linear infinite}
 .reactorArt line[stroke-dasharray="10 6"]{animation:jacketTravel .6s linear infinite}
}
@keyframes gasTravel{to{stroke-dashoffset:-24}}
@keyframes jacketTravel{to{stroke-dashoffset:-16}}

.posterMain .hero{font-size:67px;letter-spacing:-.035em;white-space:nowrap}
#stage.narrow #page.p1 .hero{font-size:82px;letter-spacing:-.04em}
.p3 .heat-blocks{background:var(--paper)}
.heat-blocks text{paint-order:stroke}
.heat-blocks .flow-marker{cursor:grab}
.samples td:nth-child(2),.samples .delta span{font:500 17px/1.3 var(--sans);white-space:normal}
.narrow #page .samples td:nth-child(2),.narrow #page .samples .delta span{font-size:16px;padding-inline:4px}
.narrow #page .samples td .sample{font-size:16px;white-space:normal}
.narrow #page .samples .group{gap:1px}
.narrow #page .samples button{padding-inline:5px}
.p5 .window p{min-height:45px;line-height:1.44;font-size:17px}
#page.p9 .digit{width:26px;font-size:24px}
#page.p9 .edit{padding-inline:7px}
#page .plot .flowArt[data-drag], [data-drag=fly],[data-drag=split],[data-drag=eff],[data-drag=thermal]{cursor:grab}
#page .plot [data-drag]:active{cursor:grabbing}
#page .plot svg text{pointer-events:none}
#page .plot svg [data-a]:focus-visible{outline:3px solid var(--signal)}
.narrow #page.p4 .between button,.narrow #page.p9 .between button{padding-inline:9px}
#page .plot figcaption{min-height:26px}
@media (prefers-reduced-motion:no-preference){.heatMotion{animation:heatMotion 1.1s linear infinite}}
@keyframes heatMotion{to{stroke-dashoffset:-40}}


/* The term keys and line breaks are shared by portrait and landscape. */
.steady-proof+.hint{padding-block:7px}
.steady-proof .proof-equation{gap:.15em;font-size:var(--proof-size)!important}
.steady-proof .proof-equation[data-proof="12.2"]{gap:1.1em}
.proof-run,.proof-pair{display:inline-flex;align-items:center;flex:none;white-space:nowrap}
.proof-pair{position:relative}
.proof-pair::after{content:'';position:absolute;inset:auto .1em -.4em;height:.18em;border:solid var(--signal);border-width:0 1.5px 1.5px}
.proof-token{transform-origin:50% 50%;font-variant-numeric:lining-nums}
.proof-token:is([data-id^="s-"],[data-id^="eq"],[data-id="times"]){margin-inline:.2em}
.proof-token:has(>.proof-sign:empty){margin:0}
.proof-token:is([data-id^="p"],[data-id="area"]){margin-right:.045em}
.proof-token:is([data-id="K"],[data-id="Z"])>.frac,.proof-ref .frac{margin-right:.07em}
.proof-sign[data-ghost]{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
.proof-token[data-tip]{cursor:help;touch-action:none}
.proof-token[data-tip]:is(:hover,:focus-visible,:active){background:var(--highlight);color:var(--signal)}
.proof-indices{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.62em;transform:translateY(-.11em)}
.proof-indices :is(sup,sub){font-size:1em;line-height:.92}
.proof-discard{position:absolute;pointer-events:none;white-space:nowrap;font:1em/1.36 var(--math)}
.proof-cancel::after{content:'';position:absolute;top:50%;left:-6%;width:112%;height:2.5px;background:var(--signal);transform:rotate(-28deg);animation:proof-stroke .22s ease-out backwards}
@keyframes proof-stroke{from{transform:rotate(-28deg) scaleX(0)}}
.proofPage .steady-proof .proof-explain{gap:0;height:118px;margin:0 0 14px;padding:10px 0 0;line-height:1.6}
.proof-ref{width:37%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;flex:none}
.proof-ref strong{font-size:15px;letter-spacing:.035em;color:var(--signal)}
.proof-ref .math{font-size:27px;color:var(--ink);line-height:1.35}
.proof-qualifier{font:14px var(--sans);color:var(--soft);margin-left:1em}
.proof-explain p{text-wrap:balance;flex:1;border-left:1px solid var(--line);padding:6px 26px 6px 32px;font-size:17px}
.steady-proof .coach-invite{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.steady-proof #tip{pointer-events:none}
.narrow #page .board.steady-proof{height:885px;padding:0 21px}
.narrow #page .steady-proof .boardhead{height:90px;margin-bottom:22px}
.narrow #page .steady-proof .boardhead button{min-height:54px;font-size:20px;padding-inline:12px}
.narrow #page .steady-proof .segments{gap:3px}
.narrow #page .steady-proof .segments button{width:41px;padding:0}
.narrow #page .steady-proof .exprnote{font-size:22px;line-height:1.55}
.narrow #page .steady-proof .row{min-height:69px}
.narrow #page .steady-proof .proof-equation{flex-direction:column;gap:.7em;font-size:max(45px,var(--proof-size))!important}
.narrow #page .steady-proof .proof-equation[data-proof="13.3"]{font-size:41px!important}
.narrow #page .steady-proof .proof-explain{flex:none;height:253px;flex-flow:column nowrap;gap:16px;justify-content:center;margin-bottom:16px}
.narrow #page .proof-ref{width:100%;flex-direction:row;gap:22px}
.narrow #page .proof-ref strong{font-size:20px}
.narrow #page .proof-ref .math{font-size:33px}
.narrow #page .proof-qualifier{font-size:18px}
.narrow #page .proof-explain p{flex:none;width:100%;border:0;font-size:23px;padding:0 18px}
.narrow #page .steady-proof #tip{font-size:23px;padding:22px;bottom:25px}
.narrow #page .steady-proof+.hint{font-size:21px;line-height:1.54}
/* Keep both sides on a common baseline while the two flow-work terms
   cross above and below the equals sign, even on a portrait screen. */
.narrow #page .steady-proof .proof-equation:is([data-proof="13.1"],[data-proof="13.2"]){flex-direction:row;font-size:32px!important;gap:.15em}
.steady-proof+.hint{text-wrap:balance}
#stage:not(.narrow) .proof-equation[data-proof^="16."] .proof-run + .proof-run{margin-left:1.5em}
#stage:not(.narrow) #page.p15 .intro h2{font-size:39px;white-space:nowrap}

/* § 3.3 — match the original teaching plates and their 1280 × 720 geometry. */
.cn .content{display:block;height:533px}
.cn .cn-split{display:grid;grid-template-columns:1.34fr 1fr;height:100%;gap:20px}
.cn .cn-left,.cn .cn-side{display:flex;flex-direction:column;justify-content:space-between;min-width:0;min-height:0;padding:24px 28px;gap:10px}
.cn .cn-left{padding:24px}
.cn .cn-head{display:flex;justify-content:space-between;align-items:center;min-height:34px;font-weight:800;font-size:18px;letter-spacing:.03em;border-bottom:1px solid var(--line);padding-bottom:14px}
.cn .cn-head>span:before{content:'';background:var(--signal);display:inline-block;width:9px;height:9px;margin:0 10px 2px 0}
.cn .cn-left>svg{width:100%;height:360px}
.cn .cn-lab>.cn-left{padding:0 12px 12px;gap:0}
.cn .cn-machine,.cn .cn-plot,.cn .cn-flow{width:100%;position:relative;min-height:0;user-select:none;touch-action:none}
.cn .cn-machine{height:245px;border-bottom:1px solid var(--line);cursor:ew-resize}
.cn .cn-machine>svg,.cn .cn-plot>svg,.cn .cn-flow>svg{width:100%;height:100%;display:block}
.cn .cn-plot,.cn .cn-flow{height:425px}
.cn .cn-lab .cn-plot{height:264px}
.cn .cn-lab .cn-machine .v-trigger{right:6px;top:8px}
.cn .cn-theory .cn-plot .v-trigger{right:0;top:0}
.cn .cn-theory .cn-plot{padding-top:25px}
.cn .cn-state,.cn .cn-legend{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cn .cn-state b{font-size:26px;font-weight:900;letter-spacing:-.02em}
.cn .cn-state small,.cn .cn-value{font:600 17px var(--mono),var(--sans);color:var(--signal)}
.cn .cn-legend{align-items:center;border-top:1px solid var(--line);padding-top:10px;font-size:16px}
.cn .cn-legend input{width:58%}
.cn .cn-side>small,.cn .cn-left small,.cn .cn-choices small{font-size:15px;color:var(--soft)}
.cn .cn-metrics{display:flex;border-block:1px solid var(--line)}
.cn .cn-metrics+.cn-metrics{border-top:none}
.cn .cn-metrics>div{flex:1;padding:10px 0 10px 13px;border-left:1px solid var(--line);display:grid;gap:3px}
.cn .cn-metrics>div:first-child{padding-left:0;border:none}
.cn .cn-metrics small{font:600 14px/1.5 var(--sans);letter-spacing:.02em;color:var(--soft)}
.cn .cn-metrics strong{font:600 23px/1.3 var(--mono);letter-spacing:-.04em}
.cn .cn-read>.hint{margin-top:13px;min-height:59px;display:flex;align-items:center}
.cn .cn-read>.cn-state{margin-bottom:10px}
.cn .cn-phase>div,.cn .cn-steps,.cn .cn-steps>div{display:flex;gap:6px;align-items:center;justify-content:space-between}
.cn .cn-phase button{flex:1}
.cn .cn-phase input{width:100%;margin:6px 0 0;height:24px}
.cn .cn-eq{display:flex;align-items:center;justify-content:center;position:relative;min-height:78px;flex-direction:column;gap:6px;font:400 33px/1.4 var(--math);color:var(--ink);white-space:nowrap}
.cn .cn-eq .frac{font-size:.88em}
.cn .cn-eq sup,.cn .cn-eq sub{font-size:.63em}
.cn .cn-eq small{font:500 14px/1.2 var(--mono);color:var(--soft);align-self:end}
.cn .cn-eq.cn-result{color:var(--signal)}
.cn .cn-eq.cn-wide{font-size:38px;min-height:162px}
.cn .cn-key{display:inline-block}
.cn .cn-eq.cn-wide .cn-key:not([data-term=b]):not([data-term=e]){color:var(--signal)}
.cn .cn-side .hint{font-size:17px;line-height:1.57;padding:14px 17px}
.cn .cn-lab .cn-side .hint{font-size:16px;padding:9px 14px}
.cn .cn-steps{border-top:1px solid var(--line);padding-top:16px}
.cn .cn-steps>div button{padding:4px 10px;font-family:var(--mono)}
.cn .cn-steps>button{min-width:72px}
.cn .cn-steps>div{gap:3px}
.cn .cn-steps button,.cn .cn-choices button{min-height:38px}
.cn .cn-review{display:flex;flex-direction:column;justify-content:space-between;height:100%;gap:18px}
.cn .cn-questions{flex:1;display:grid;grid-template-rows:repeat(3,minmax(0,1fr));padding:0 28px}
.cn .cn-question{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:24px}
.cn .cn-question+.cn-question{border-top:1px solid var(--line)}
.cn .cn-question>strong{font:800 43px/1 var(--mono);letter-spacing:-.06em;color:var(--signal)}
.cn .cn-question h3{font-size:22px;line-height:1.45;max-width:755px;letter-spacing:-.01em}
.cn .cn-question p{font-size:17px;color:var(--soft);margin-top:8px;line-height:1.52;max-width:730px}
.cn .cn-question p b{color:var(--signal)}
.cn .cn-choices{display:flex;align-items:center;gap:16px}
.cn .cn-routes{display:flex;gap:14px}
.cn .cn-routes button{flex:1;justify-content:space-between;padding:10px 23px;font-size:18px}
.cn .cn-routes button span{font:600 18px var(--mono)}
.cn .cn-review>.between>.cn-steps{padding:0;border:none;gap:15px}
.cn .cn-algebra .cn-left,.cn .cn-quality .cn-left{padding:32px 36px}
.cn .cn-bars{display:grid;gap:32px}
.cn .cn-bar{font-size:20px;display:grid;gap:10px}
.cn .cn-bar output,.cn .cn-heat strong{font:600 21px var(--mono)}
.cn .cn-bar>div+div{height:32px;background:var(--fill);position:relative}
.cn .cn-bar>div+div:after{content:'';position:absolute;left:50%;top:-5px;bottom:-5px;width:1px;background:var(--ink)}
.cn .cn-bar i{height:100%;position:absolute;transform-origin:0 50%}
.cn .cn-note{font-size:18px;color:var(--soft);border-top:1px solid var(--line);padding-top:18px}
.cn .cn-param{display:grid;gap:10px}
.cn .cn-param .label{font-size:17px;font-weight:700}
.cn .cn-param input[type=range]{width:100%}
.cn .cn-param .digit{touch-action:none}
.cn .cn-heat,.cn .cn-heat-key{font-size:18px}
.cn .cn-heat-key,.cn .cn-stack{display:flex;justify-content:space-between;position:relative}
.cn .cn-stack{background:var(--ink);height:42px;margin:11px 0}
.cn .cn-stack i{background:var(--signal);transform-origin:left center}
.cn .cn-stack b{position:absolute;width:1px;top:0;bottom:0;background:var(--white);opacity:.76}
.cn .cn-heat strong,.cn .cn-heat-key b{color:var(--signal)}
.cn .cn-quality .cn-side .hint{font-size:15px}
.cn .cn-quality .cn-result{font-size:34px}
.cn .cn-theorem .cn-left>button{align-self:flex-end}
#layer .cn-hit{pointer-events:none!important;cursor:default!important}
#stage.narrow #page.cn:not(.isPoster) header{height:194px;padding-top:22px}
#stage.narrow #page.cn header .corner{margin-bottom:9px}
#stage.narrow #page.cn header h1{font-size:34px}
#stage.narrow #page.cn header p{font-size:19px;margin-top:6px;line-height:1.42}
#stage.narrow #page.cn .content{display:block;height:1035px}
.narrow #page.cn .cn-split{grid-template-columns:1fr;grid-template-rows:492px 1fr;gap:16px}
.narrow #page.cn .cn-lab{grid-template-rows:487px 1fr}
.narrow #page.cn .cn-left,.narrow #page.cn .cn-side{padding:16px 25px;gap:8px}
.narrow #page.cn .cn-lab .cn-left{padding:0 14px 7px}
.narrow #page.cn .cn-machine{height:223px}
.narrow #page.cn .cn-plot,.narrow #page.cn .cn-flow{height:406px}
.narrow #page.cn .cn-lab .cn-plot{height:248px}
.narrow #page.cn .cn-head{font-size:21px;padding-bottom:10px;min-height:37px}
.narrow #page.cn .cn-side .hint{font-size:21px;line-height:1.44}
.narrow #page.cn .cn-lab .cn-side .hint{font-size:20px;min-height:53px}
.narrow #page.cn .cn-split button:not(.digit):not(.v-trigger),.narrow #page.cn .cn-review button{font-size:20px;min-height:48px}
.narrow #page.cn .cn-lab .cn-phase input{margin:3px 0 0;height:33px}
.narrow #page.cn .cn-metrics>div{padding-block:7px}
.narrow #page.cn .cn-metrics small,.narrow #page.cn .cn-side>small,.narrow #page.cn .cn-left small{font-size:18px}
.narrow #page.cn .cn-metrics strong{font-size:27px}
.narrow #page.cn .cn-read>.cn-state{margin-bottom:7px}
.narrow #page.cn .cn-state b{font-size:29px}
.narrow #page.cn .cn-state small,.narrow #page.cn .cn-legend,.narrow #page.cn .cn-value,.narrow #page.cn .cn-param .label{font-size:21px}
.narrow #page.cn .cn-eq{font-size:42px}
.narrow #page.cn .cn-param{gap:4px}
.narrow #page.cn .cn-questions{padding-inline:25px}
.narrow #page.cn .cn-question{grid-template-columns:62px 1fr;grid-template-rows:auto auto;gap:17px;align-content:center}
.narrow #page.cn .cn-choices{grid-column:2;gap:18px}
.narrow #page.cn .cn-choices small{font-size:21px}
.narrow #page.cn .cn-question h3{font-size:26px}
.narrow #page.cn .cn-question p{font-size:21px}
.narrow #page.cn .cn-routes{gap:6px}
.narrow #page.cn .cn-routes button{padding-inline:12px}
.narrow #page.cn .cn-review>.between{font-size:18px;gap:8px}
.narrow #page.cn .cn-review>.between .cn-steps{gap:5px}
.narrow #page.cn .cn-review>.between .cn-steps button{padding-inline:9px}
.narrow #page.cn .cn-heat,.narrow #page.cn .cn-heat-key,.narrow #page.cn .cn-note{font-size:22px}
.narrow #page.cn .cn-algebra .cn-left,.narrow #page.cn .cn-quality .cn-left{padding:25px 32px}
.narrow #page.cn .cn-quality .cn-side .hint{font-size:19px}
.narrow #page.cn .cn-steps{padding-top:11px}
@media(prefers-reduced-motion:reduce){.cn *{animation:none!important;transition:none!important}}

/* Entropy diagrams, restored at full resolution in the reference drawer. */
:root{--en-tint:#ff4f1f24}
body.dark{--en-tint:#ff684030}
.cn.entropy .en-plate,.cn.entropy .en-transfer{display:grid;place-items:center;min-height:0;flex:1}
.en-fig{display:block;width:100%;height:100%;max-height:100%;user-select:none}
.en-fig .en-label{font:600 19px var(--sans)}
.en-fig .en-number{font:600 22px var(--mono),var(--sans)}
.en-fig .en-accent{font:700 20px var(--sans);fill:var(--signal)}
.en-fig .en-math{font:italic 23px var(--math)}
.en-fig .en-tick{font:500 17px var(--mono),var(--sans);fill:var(--soft)}
.en-fig .en-id{font:700 18px var(--mono);fill:var(--paper)}
.entropy .cn-legend{min-height:47px;font-size:17px;color:var(--soft)}
.entropy .cn-legend input{max-width:62%;flex:1}
.entropy .cn-legend .group{width:100%;justify-content:center}
.entropy .cn-legend b,.entropy .cn-head .en-step{font-weight:600;font-variant-numeric:tabular-nums}
.entropy .en-strip{display:flex;justify-content:space-between;align-items:center;font-size:17px;gap:10px;line-height:1.5;padding:8px 0}
.entropy .en-strip b{font:600 18px var(--mono),var(--sans);color:var(--signal)}
.entropy .cn-head .en-step{font:500 17px var(--mono);color:var(--soft)}
.entropy .en-lab .cn-machine{height:261px}
.entropy .en-lab .cn-legend{padding-top:6px}
.entropy .cn-side .group button{flex:1}
.entropy .en-balance .cn-plot{flex:1;min-height:0;height:auto;padding-top:25px}
.entropy .en-balance .cn-plot .v-trigger{top:0;right:0}
.entropy .en-balance .cn-side{padding-block:15px;gap:5px}
.entropy .en-balance .cn-param{gap:1px}
.entropy .en-balance .cn-param .digit{font-size:23px;width:25px;height:33px}
.entropy .en-balance .cn-metrics>div{padding-block:6px}
.entropy .en-balance .hint{padding:10px 13px}
.entropy .en-balance .cn-eq{min-height:50px;flex-direction:row;justify-content:space-between;padding-left:20%}
.entropy .en-balance .en-strip{padding:3px 0}
.entropy .en-balance .cn-metrics strong{font-size:22px}
.entropy .en-int{display:inline-block;font-size:1.35em;line-height:1;vertical-align:-.06em}
.entropy .en-int sup,.entropy .en-int sub{font-size:.42em;position:relative;vertical-align:middle;top:.57em}
.entropy .en-int sup{top:-.96em;left:-.14em}
.entropy .cn-steps>div button{padding-inline:9px}
.entropy .cn-metrics strong{font-family:var(--mono),var(--sans)}
#stage #page.entropy.p1 .hero{font-size:102px;line-height:1.06;margin-block:25px 12px}
#stage.narrow #page.entropy.p1 .hero{font-size:107px;margin-block:20px 9px}
#stage.narrow #page.entropy .en-lab .cn-machine{height:260px}
#stage.narrow #page.entropy .cn-legend{font-size:20px}
#stage.narrow #page.entropy .cn-steps>div button{padding-inline:15px}
#stage.narrow #page.entropy .en-strip,#stage.narrow #page.entropy .en-strip b{font-size:20px}
#stage.narrow #page.entropy .en-balance .cn-plot{height:auto}
#stage.narrow #page.entropy .en-balance .cn-side{gap:4px;padding-block:10px}
#stage.narrow #page.entropy .en-balance .cn-metrics>div{padding-block:3px}
#stage.narrow #page.entropy .en-balance .cn-param{gap:0}
#stage.narrow #page.entropy .en-balance .cn-param input[type=range]{height:24px}
#stage.narrow #page.entropy .en-balance .cn-param .digit{font-size:26px;width:30px;height:36px}
#stage.narrow #page.entropy .en-balance .cn-eq{min-height:46px;font-size:33px}
#stage.narrow #page.entropy .en-balance .en-strip{padding-block:2px}
@media(prefers-reduced-motion:no-preference){
 .en-molecule{animation:en-motion .76s ease-in-out alternate infinite}
 .en-molecule.m0{animation-duration:.28s}.en-molecule.m2{animation-duration:.63s}
 .en-atom{animation:en-diffusion .88s cubic-bezier(.18,.58,.19,1) backwards}
 .paused .en-molecule,.paused .en-atom{animation-play-state:paused}
}
@keyframes en-motion{0%{transform:translate(calc(-1 * var(--dx)),calc(-1 * var(--dy)))}100%{transform:translate(var(--dx),var(--dy))}}
@keyframes en-diffusion{from{transform:translateX(var(--start))}}

.cn.entropy .en-plate,.cn.entropy .en-transfer{display:block;position:relative;min-width:0}
.cn.entropy :is(.en-plate,.en-transfer)>.en-fig{position:absolute;inset:0}
#stage:not(.narrow) #page.entropy.p1 .en{font-size:37px}
#stage.narrow #page.entropy .en-lab .cn-machine{height:238px}
#stage.narrow #page.entropy .en-plate{min-height:0}
.cn.entropy.p11 .cn-eq:not(.cn-result){font-size:30px}

/* Compact screens fit all nine observation stops. */
@media(min-height:551px) and (max-height:850px) and (min-width:741px){
 body .v-lab aside:has(nav button:nth-child(9)){gap:8px;padding-block:14px 10px}
 body .v-lab aside:has(nav button:nth-child(9)) .v-info{min-height:3.4em}
 body .v-lab aside:has(nav button:nth-child(9)) .v-counter strong{font-size:8.2vh}
 body .v-lab nav:has(button:nth-child(9)) button{padding:6px 9px}
}
@media(max-height:550px) and (orientation:landscape){
 body .v-lab aside:has(nav button:nth-child(9)){padding:5px 0 5px 10px;gap:5px}
 body .v-lab nav:has(button:nth-child(9)){grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
 body .v-lab nav:has(button:nth-child(9)) button{font-size:12px;min-height:29px;padding:6px 2px}
 body .v-lab aside:has(nav button:nth-child(9)) .v-guide{font-size:11px;line-height:1.36}
}
.ec-work{flex:1;display:flex;flex-direction:column;justify-content:center;gap:7px;min-height:0}
#page.cn.entropy .ec-work .cn-eq{min-height:46px;font-size:24px;line-height:1.22;text-align:center}
.ec .cn-key{display:inline-block;max-width:100%}
.ec .cn-expression{max-width:100%}
#stage.narrow #page.cn .ec-work .cn-eq{font-size:29px;min-height:48px}
.ec-live .hint{margin-top:12px}
.ec .cn-side .hint{font-size:17px}
.ec .cn-machine{touch-action:none}
.ec .cn-side .between button{padding-inline:12px}
.ec .cn-left .cn-head button{font-size:16px}
.ec .cn-left>.group button{flex:1}

#jt-room .jt-headline{font-size:calc(82 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:8.1vw}
#stage.narrow #page.entropy.p1 .en{display:block}
#stage #page.entropy.p1 .hero{font-size:75px;line-height:1.12;white-space:normal;max-width:5em;text-wrap:balance}
#stage.narrow #page.entropy.p1 .hero{font-size:74px;max-width:none}
#jt-room .jt-headline{font-size:calc(54 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:6vw}
#stage #page.cn .cn-routes button{padding-inline:10px;gap:4px}
#stage.narrow #page.cn .cn-routes{display:grid;grid-template-columns:repeat(3,1fr)}
#stage.narrow #page.cn .cn-routes button{padding:6px 10px;font-size:18px;min-height:40px}
#stage #page.cn .co-table{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
#stage #page.cn .co-table button{padding:6px 4px}
#stage #page.entropy.p1 .hero{font-size:72px;line-height:1.10;max-width:5.2em;padding-bottom:14px;margin-bottom:-2px}
#stage.narrow #page.entropy.p1 .hero{font-size:58px;max-width:9em;padding-bottom:12px;margin-bottom:-3px}
#stage.narrow #page.cn .cn-routes{grid-template-columns:repeat(2,1fr)}
#jt-room .jt-headline{font-size:calc(39 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:5vw}
.cn.entropy .re-sub{font-size:.72em}
#stage #page.entropy.p1 .hero{font-size:57px;max-width:7.3em;white-space:nowrap;line-height:1.14}
#stage.narrow #page.entropy.p1 .hero{font-size:51px;max-width:none}
#jt-room .jt-headline{font-size:calc(27 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:3.7vw}
.ec-work .cn-expression sup,.ec-work .cn-expression sub{line-height:0}
#stage #page.cn .ec-work .cn-eq{min-height:42px;gap:2px}
#stage.narrow #page.cn .ec-work .cn-eq{min-height:45px}
#stage #page.cn .ec-work .cn-eq small{font-size:13px}
#page.cn.entropy .ec-work .cn-eq .eq-wide{font-size:.88em}
#stage #page.cn .ec .cn-side .hint{padding-block:11px}

#stage.narrow .credit .eq-full,#stage:not(.narrow) .credit .eq-brief{display:none}
#stage.narrow .credit .eq-brief{white-space:nowrap}
#stage.narrow #page.cn .cn-routes button:last-child:nth-child(odd){grid-column:1/-1}

#stage #page.entropy.p1 .hero{font-size:72px}
#stage.narrow #page.entropy.p1 .hero{font-size:54px}
#jt-room .jt-headline{font-size:calc(37 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:4.8vw}
#stage #page.cn .ec-work .cn-eq .eq-wide{font-size:.82em}
#stage #page.cn .ec-work .cn-eq .eq-long{font-size:.74em}
#stage #page.cn .ec-work .cn-eq .cn-key{white-space:nowrap}

#stage #page.entropy.p1 .hero{font-size:56px;line-height:1.24}
#stage.narrow #page.entropy.p1 .hero{font-size:48px}
#jt-room .jt-headline{font-size:calc(27 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:3.9vw}

#stage #page.entropy.p1 .hero{font-size:78px;line-height:1.08}
#stage.narrow #page.entropy.p1 .hero{font-size:59px}
#jt-room .jt-headline{font-size:calc(39 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:5.1vw}


#stage #page.entropy.p1 .hero{font-size:94px;letter-spacing:-.04em}
#stage.narrow #page.entropy.p1 .hero{font-size:78px}
#jt-room .jt-headline{font-size:calc(65 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:8vw}
.cn .cn-eq .eq-wide{font-size:23px}
.cn .cn-eq .eq-long{font-size:20px}
.cn .cn-metrics strong{font-variant-numeric:tabular-nums}

#stage #page.entropy.p1 .hero{font-size:78px}
#stage.narrow #page.entropy.p1 .hero{font-size:68px}
#jt-room .jt-headline{font-size:calc(52 * var(--unit))}
#jt-room.is-portrait .jt-headline{font-size:6.8vw}
.cn .va-labels button{font-size:16px;padding-inline:10px}
.narrow .cn .va-labels button{font-size:19px}

.cn-expression .u{font-style:normal}.cn-expression .eq-tiny{font-size:18px}.cn .en-fig .en-unit{font:600 17px var(--sans)}
`,document.head.append(sn),document.body.insertAdjacentHTML("beforeend",`
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<marker id="end" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="6" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 4 0 8Z" fill="var(--ink)"/></marker>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V8" stroke="var(--soft)" stroke-width="1.2" opacity=".55"/></pattern>
</defs></svg>
<main id="stage">
<section id="page" aria-label="粒子配分函数的计算"></section>
<footer id="foot"></footer><div id="progress"></div><nav id="hud"></nav><aside id="layer"></aside></main>
`),(()=>{"use strict";const Ke={edition:"public"},S=[{id:"E01",source:"420–430",en:"PARTITION FUNCTIONS",title:"同一个分子，怎么有两个配分函数",body:"把一氧化氮的振动基态从半格高移到零，配分函数会变几十倍。难道只是换了一个刻度起点，分子的振动就变了？",note:"先认清能量参照，再分别处理平动、转动、振动、电子和核运动。",q:"两种记法应该给出相同的什么量？",a:"同一温度下各振动能级的粒子分数应完全一致。"},{id:"E02",source:"420–430",en:"PREDICTIONS",title:"哪几项可以省去求和",body:"能级间隔越小，越有机会用积分。间隔很大，则要检查是否只剩基态。能不能用同一种办法计算全部运动？",note:"留意能级简并和零点能这两个不同因素。",q:"这一节是在算整个系统的配分函数吗？",a:"这里的 q 是单粒子配分函数，后面再用它求系统的热力学量。"},{id:"E03",source:"426–429",en:"VIBRATION SCALE",title:"让两把能量尺同时读数",body:"把温度调到 300 K。先锁定 NO，再比较氯气和碘蒸气的双原子分子。哪一种分子的两个读数差别最大？",note:"线稿只列前四项，数值按完整等比级数计算。换分子时采用表 9.5.1 的数据。",q:"有一个配分函数小于一，合理吗？",a:"保留正的振动零点能时，每一项都被共同压低，和可以小于一。",route:"分解"},{id:"E04",source:"420–421",en:"FACTORIZATION",title:"先把两种运动配成一张表",body:"假设两种运动相互独立，各自有若干能级。任选第一种的一行和第二种的一列，就确定了一个组合的能量与权重。",note:"左图是自拟的两行三列算例，单项权重已含相应简并度。",q:"为什么组合的权重可以相乘？",a:"独立能量相加使指数因子相乘，态数也按独立选择相乘。",route:"分解"},{id:"E05",source:"421",en:"PRODUCT",title:"把六格的规律推广到五种运动",body:"先对一个方向求和，把不含该方向指标的因子提出。再依次对另外几个指标求和，得到各运动配分函数的乘积。",note:"如果运动之间存在明显耦合，能量不再简单相加，就不能直接拆分。",q:"只有哪一项直接含有容器体积？",a:"在这里的理想气体模型中，平动是分子整体在容器内运动，平动配分函数显式含 V。",route:"分解"},{id:"E06",source:"422–423",en:"REFERENCE",title:"把所有能量减去基态能量",body:"用上标零表示改取基态为能量零点。每一项都比原来多出同一个正指数因子，因此新旧配分函数之间只差一个倍数。",note:"只改参考点，不改能量间隔。负的基态能量也可用同一换算式。",q:"两种 q 何时相等？",a:"基态能量本来就是零时完全相等。若基态能量相对 kT 极小，也可近似相等。",route:"分解"},{id:"E07",source:"423",en:"NO FREQUENCY",title:"用一条振动频率换算零点",body:"例 9.5.1 给 NO 的频率为 5.602 乘十的十三次方每秒。把它换成半份振动能，再除以 300 K 的热能尺度。",note:"本例直接使用频率。后面的例 9.5.4 另给了振动特征温度，两组输入略有差别。",q:"配分函数相差约八十八倍，为什么占据概率没变？",a:"某一级的权重与总权重同时乘这个倍数，归一化时恰好相消。",route:"分解"},{id:"E08",source:"423–424",en:"TRANSLATION",title:"三个方向的求和可以分开",body:"从长方体势箱的三个正整数量子数出发。平动能量是三个方向的和，所以配分函数拆成三个一维因子。",note:"每个三元组已经是一个量子态，无需再乘能级简并度。",q:"如果只知道三个方向之一，能把它直接立方吗？",a:"立方箱三个因子相同才可以直接立方。一般长方体要用三条边各算一次。",route:"平动"},{id:"E09",source:"424",en:"INTEGRAL",title:"橙点够密，才能用面积近似",body:"令 A² 表示一个方向基态能量与 kT 的比。让 A 变小，观察相邻整数项变化得有多慢，再比较离散和与从零开始的积分。",note:"求和从一开始，积分下限取零是一项近似。示例求和到尾项可以忽略。",q:"如果 A 接近一，为什么误差明显？",a:"只有少数低量子数的项有明显贡献，一个间隔的误差就不能忽略。",route:"平动"},{id:"E10",source:"424–425",en:"VOLUME",title:"把三个长度合成体积",body:"一维的高斯积分给出与边长成正比的因子。三方向相乘，边长乘积正好是体积，温度与质量则都出现二分之三次幂。",note:"这里用宏观容器近似，温度、质量和体积须采用一致单位。",q:"把同温容器体积增至两倍，单粒子的平动配分函数怎样变？",a:"平动可用的空间加倍，平动配分函数也加倍。",route:"平动"},{id:"E11",source:"425",en:"ARGON",title:"算一只氩原子的平动配分函数",body:"例 9.5.2 给出 300 K 和一立方厘米的体积。把氩的摩尔质量换成单原子质量，再求平动配分函数及每个自由度的几何平均值。",note:"复算使用教材给定的常数和舍入。其他温度为延伸。",q:"结果为什么这么大？",a:"宏观体积里平动能级极密，同一热能范围容纳极多平动态。",route:"平动"},{id:"E12",source:"425–426",en:"ROTOR SUM",title:"每一级前面还有一个奇数",body:"对线形刚性转子，能量与 J 乘 J 加一成正比。每级有二 J 加一个取向态。两项结合，单项权重可能先升高再下降。",note:"先不作转动对称数修正。横向扫描温度相对转动特征温度的倍数。",q:"为什么不能只把指数项相加？",a:"那会漏掉同一转动能级的不同角动量投影。",route:"转动"},{id:"E13",source:"426",en:"CHARACTERISTIC",title:"查表比较两把温度尺",body:"逐项翻看表 9.5.1。比较 300 K 与每种物质的转动、振动特征温度。氢气的转动和碘分子的振动都值得单独检查。",note:"转动特征温度由转动惯量决定，振动特征温度来自振动频率。图中横轴用对数。",q:"为什么碘分子的振动不能照搬 NO 的结论？",a:"它的振动特征温度约 307 K，与室温相当，激发振动态已有明显占据。",route:"转动"},{id:"E14",source:"426",en:"ROTATION INTEGRAL",title:"转动求和里恰好藏着一个微分",body:"温度远高于转动特征温度时，以积分近似求和。把 J 乘 J 加一换成新变量，简并度恰好提供变量替换需要的因子。",note:"图示未除对称数的量子求和。温度比太低时，积分近似会偏离求和结果。",q:"换元后为什么没有额外的系数？",a:"对 J 求导得到二 J 加一，恰好与原来的统计权重相同。",route:"转动"},{id:"E15",source:"426–427",en:"SYMMETRY",title:"转半圈后，两个端点分得清吗",body:"比较一氧化碳与氮气。两端相同的线形分子转半圈就重合。高温转动公式要除以对称数，去掉等价取向的重复。",note:"对称数按绕垂直于分子轴的适当轴旋转一整圈时的重合次数计算。",q:"低温也能把每个量子态一律除以二吗？",a:"不能。低温要具体考虑允许的转动态及核自旋统计。这里讨论的是高温积分公式。",route:"转动"},{id:"E16",source:"427",en:"NITROGEN",title:"用转动惯量反推氮分子的 q",body:"例 9.5.3 给氮分子的转动惯量为 1.394 乘十的负四十六次方千克平方米。先算特征温度，再把同核对称数放进分母。",note:"例题按给定的转动惯量得到 2.89 K。查表列出的 2.863 K 为另一组精度的数据。",q:"两个转动自由度各自的几何平均是多少？",a:"取转动配分函数的平方根，在 298.15 K 约为 7.18。",route:"转动"},{id:"E17",source:"427–428",en:"VIBRATION SERIES",title:"振动的头一项为什么小于一",body:"保留谐振子的半份零点能。把不随振动量子数改变的部分提出，每升一级又要乘同一个衰减因子。",note:"这里讨论一个简谐振动模式，简并度取一。",q:"为什么不把求和换成积分？",a:"当振动特征温度高于或接近实际温度时，相邻项的大小相差明显，离散求和更合适。",route:"振动"},{id:"E18",source:"428",en:"GEOMETRIC SERIES",title:"把无限多个振动态一次加完",body:"令相邻项的比为 x。把整串和乘 x 再从原式减去，除了第一项，其余项彼此抵消。",note:"实际温度为正且频率为正，所以公比小于一。",q:"为什么可以把级数求到无穷？",a:"理想谐振子的能级无限延伸，正温下各项按固定比例衰减，几何级数收敛。",route:"振动"},{id:"E19",source:"428",en:"GROUND REFERENCE",title:"把半份零点能提出去",body:"在振动基态取零的能量尺上，第一项恰好是一。用刚算出的结果乘上能量平移因子，就能得到新的配分函数。",note:"同一模式使用两种约定时，不能把一个约定的分子与另一个约定的分母混用。",q:"这个配分函数怎样给出基态概率？",a:"零能基态权重是一，除以 qᵥ⁰ 就得到基态概率。",route:"振动"},{id:"E20",source:"428–429",en:"NO AT 300 K",title:"一氧化氮有多少留在振动基态",body:"按例 9.5.4 取振动特征温度 2699 K，求 300 K 时的两个配分函数。最后算一算处在所有激发态的总比例。",note:"多保留几位小数，才能看出基态取零的配分函数与一的微小差别。",q:"把 qᵥ⁰ 写成一，是否意味着严格没有激发？",a:"只是低温近似。有限正温下，激发态仍有很小的占据概率。",route:"振动"},{id:"E21",source:"428–429",en:"COMPARISON",title:"再换一次分子，检验近似",body:"固定 300 K，把三种分子的振动特征温度依次代入同一个公式。特征温度越低，相邻振动态越容易同时出现。",note:"这是使用表中数据的延伸比较，不把分子当成具有同一个振动频率。",q:"哪一档最不能忽略振动激发？",a:"碘分子。它的公比最大，高于基态的各项合计占比也最大。",route:"振动"},{id:"E22",source:"429",en:"ELECTRONIC",title:"只留电子基态，别漏掉简并度",body:"当电子激发能远大于热能，可近似只保留基态项。能量零点移到基态时，留下的就是电子基态的简并度。",note:"示例按教材的基态计数。具体温度下若有低能激发态可占据，需把它们加回。",q:"所有分子都能直接写一吗？",a:"不能。教材给氧分子的电子基态简并度为三，NO 为二，且 NO 的低电子能级间距要特别检查。",route:"基态"},{id:"E23",source:"429–430",en:"NUCLEAR",title:"核运动也要单独记一项",body:"仅占核基态时，先保留核基态能及其统计权重。若以该基态为零，核配分函数成为一个由核态决定的常数。",note:"这一步假设核激发可以忽略。示意的简并度由选项给定。",q:"常数能不能直接丢掉？",a:"要看所求物理量是否消去这项。计算完整配分函数时应先保留。",route:"基态"},{id:"E24",source:"429–430",en:"REFERENCE TABLE",title:"最后检查五个因子的使用条件",body:"对照表 9.5.2，把平动、转动、振动、电子与核五项合起来。动手选一个因子，先说清它采用的近似，再写公式。",note:"这里统一以各自基态为能量零点，平动取宏观容器近似，转动限于高温线形情形。",q:"五项中哪一项与容器体积直接相关？",a:"平动。其余四项在独立的理想气体分子模型中属于内部运动。",route:"基态"},{id:"E25",source:"420–430",en:"CHECKPOINT",title:"先选参照，再选求和方法",body:"检查自己的答案有没有把能量平移当成能量差改变，有没有漏掉对称数，是否在振动能级上误用积分。",note:"回看相应数据，逐步核对条件。",q:"为什么温度相同也要区分物质？",a:"转动惯量、频率和基态简并度都是物质特有的数据。"},{id:"E26",source:"420–430",en:"RECAP",title:"把分子的运动装进五个因子",body:"配分函数汇总每一种运动可利用的量子态。知道它怎样随温度与体积变化，下一节就能从微观能级计算系统的热力学能。",note:"请同时保留能量零点的约定。",q:"哪一步依赖运动彼此近似独立？",a:"把总配分函数拆成五项乘积这一步。"}],I={topic:"9.5",total:26,pages:[{id:"E01",title:"同一个分子，怎么有两个配分函数",page:1,review:null},{id:"E02",title:"哪几项可以省去求和",page:2,review:null},{id:"E03",title:"让两把能量尺同时读数",page:3,review:null},{id:"E04",title:"先把两种运动配成一张表",page:4,review:null},{id:"E05",title:"把六格的规律推广到五种运动",page:5,review:null},{id:"E06",title:"把所有能量减去基态能量",page:6,review:null},{id:"E07",title:"用一条振动频率换算零点",page:7,review:null},{id:"E08",title:"三个方向的求和可以分开",page:8,review:null},{id:"E09",title:"橙点够密，才能用面积近似",page:9,review:null},{id:"E10",title:"把三个长度合成体积",page:10,review:null},{id:"E11",title:"算一只氩原子的平动配分函数",page:11,review:null},{id:"E12",title:"每一级前面还有一个奇数",page:12,review:null},{id:"E13",title:"查表比较两把温度尺",page:13,review:null},{id:"E14",title:"转动求和里恰好藏着一个微分",page:14,review:null},{id:"E15",title:"转半圈后，两个端点分得清吗",page:15,review:null},{id:"E16",title:"用转动惯量反推氮分子的 q",page:16,review:null},{id:"E17",title:"振动的头一项为什么小于一",page:17,review:null},{id:"E18",title:"把无限多个振动态一次加完",page:18,review:null},{id:"E19",title:"把半份零点能提出去",page:19,review:null},{id:"E20",title:"一氧化氮有多少留在振动基态",page:20,review:null},{id:"E21",title:"再换一次分子，检验近似",page:21,review:null},{id:"E22",title:"只留电子基态，别漏掉简并度",page:22,review:null},{id:"E23",title:"核运动也要单独记一项",page:23,review:null},{id:"E24",title:"最后检查五个因子的使用条件",page:24,review:null},{id:"E25",title:"先选参照，再选求和方法",page:25,review:null},{id:"E26",title:"把分子的运动装进五个因子",page:26,review:null}],routes:[{id:"分解",pages:[3,4,5,6,7]},{id:"平动",pages:[8,9,10,11]},{id:"转动",pages:[12,13,14,15,16]},{id:"振动",pages:[17,18,19,20,21]},{id:"基态",pages:[22,23,24]}]},Z="assets/partitionruler.95fd64c4f96bf8ba.webp",me={state(e,n){const t=[2699,798,307][e],o=200+400*n,a=Math.exp(-t/o),i=1/(1-a),r=i*Math.sqrt(a);return{T:o,u:n,theta:t,q0:i,q:r,a:r/2.6,b:i/2.6,v:.8,read:"T "+o.toFixed(1)+" K   /   q "+r.toFixed(4)+"   /   q0 "+i.toFixed(4)}}},v=(e,n=document)=>n.querySelector(e),Q=(e,n=document)=>[...n.querySelectorAll(e)],q=v("#page"),N=v("#stage"),pe=v("#layer"),ee=v("#hud"),Be=v("#foot"),oe=matchMedia("(prefers-reduced-motion:reduce)"),C=e=>String(e).padStart(2,"0"),V=(e,n,t)=>Math.max(n,Math.min(t,e)),ft=!0,B=e=>Number(I.pages[e-1].id.slice(1)),re=e=>I.pages.find(n=>n.id==="E"+C(e)).page,ie=()=>B(s.p),we=I.routes.map(e=>e.id),Rn=I.routes.map(e=>e.pages.at(-1)),Oe=e=>Math.max(0,I.routes.findIndex(n=>n.pages.includes(e))),De=()=>({p:1,get scene(){return I.pages[this.p-1].id},done:Object.fromEntries(we.map(e=>[e,!1])),guess:{},frozen:!1,step:{},phase:0,contact:0,vector:!1,amount:0,set4:0,set5:0,set6:1,set7:300,set8:0,set9:.1,set10:1,set11:300,set12:10,set13:5,set14:20,set15:0,set16:298.15,set17:0,set18:300,set19:0,set20:300,set21:0,set22:0,set23:0,set24:1,lock:null,quiz:{},revealed:{},back:0,most:0});let s=De(),le=1,Ie=!1,F="",We="当前内容",Ve=0,ne=!1,Je=0,H=null,J="",pn=0,te=[];const ve=(e=ie())=>s.step[e]||0,xt=(e,n=1,t=!0)=>{let o=Number(Math.abs(e).toFixed(n));return o===0?"0":(e<0?"−":t?"+":"")+o.toFixed(n)},m=(e,n,t=!1,o="",a="")=>`<button type="button" data-a="${n}" class="${t?"sel ":""}${o}" ${a}>${e}</button>`,ln=(e,n,t)=>`<div class="group">${e.map(([o,a])=>m(a,`set:${n}:${o}`,o===t)).join("")}</div>`,cn=(e,n,t,o=1,a="")=>`<input type="range" aria-label="${a||e}" data-slider="${e}" min="${n}" max="${t}" step="${o}" value="${s[e]}">`,Xe=e=>`<div class="hint">${e}</div>`,ut=e=>`<span class="math">${e}</span>`,Fn=(e,n)=>`<span class="frac"><span>${e}</span><span>${n}</span></span>`,mt=(e,n,t,o="")=>`<span class="partial" ${o?'tabindex="0" data-tip="'+o+'" title="'+o+'"':""}><span>(</span>${Fn("∂"+e,"∂<i>"+n+"</i>")}<span>)</span><sub>${t}</sub></span>`,bt='<span class="obscure"> — — — </span>',Se=(e,n,t,o="")=>`<svg viewBox="0 0 ${e} ${n}" xmlns="http://www.w3.org/2000/svg" ${o}>${t}</svg>`,X=(e,n,t,o,a=1,i="",r="currentColor",p="")=>`<line x1="${e}" y1="${n}" x2="${t}" y2="${o}" stroke="${r}" stroke-width="${a}" stroke-dasharray="${i||"none"}" ${p}/>`,ye=(e,n,t,o,a=2,i="")=>X(e,n,t,o,a,i,"currentColor",'marker-end="url(#end)"'),Ge=(e,n,t,o="",a="middle",i="")=>`<text x="${e}" y="${n}" text-anchor="${a}" class="${o}" ${i}>${t}</text>`,G=(e,n,t=6,o="currentColor",a=1.8,i="")=>`<circle cx="${e}" cy="${n}" r="${t}" stroke="currentColor" stroke-width="${a}" stroke-dasharray="${i||"none"}" fill="${o}"/>`,Re=(e,n,t,o,a="none",i=1,r="currentColor")=>`<rect x="${e}" y="${n}" width="${t}" height="${o}" fill="${a}" stroke="${r}" stroke-width="${i}"/>`,dn=(e,n=2,t="currentColor",o="none",a="")=>`<path d="${e}" fill="${o}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-dasharray="${a||"none"}"/>`,wt=(e,n,t,o=74)=>Re(e-o/2,n-16,o,26,"var(--ink)",0)+Ge(e,n+2,t,"tag"),vt=(e,n)=>`<g style="color:var(--signal)">${G(e,n,14,"none",1.8,"3 3")+G(e,n,8,"var(--signal)")+G(e,n,3,"var(--white)",0)}</g>`,D=(e,n)=>Array.from({length:e},(t,o)=>n(o)).join(""),yt=(e,n="")=>`<figure class="panel plot">${e}${n?"<figcaption>"+n+"</figcaption>":""}</figure>`,kt=(e,n)=>`<div class="two">${e}<section class="panel padded spread">${n}</section></div>`,Ln=(e,n)=>`<div class="between"><span class="label">${e}</span>${n}</div>`,ke={amount:[0,2,0],set4:[0,2,0],set5:[0,2,0],set6:[0,5,1,"",1],set7:[250,500,0,"",3],set8:[0,2,0],set9:[.05,1,2,"",1],set10:[.5,3,1,"",1],set11:[200,500,0,"",3],set12:[1,60,0,"",2],set13:[1,11,0,"",2],set14:[1,99,0,"",2],set15:[0,1,0],set16:[200,400,2,"",3],set17:[0,2,0],set18:[200,600,0,"",3],set19:[0,2,0],set20:[200,600,0,"",3],set21:[0,2,0],set22:[0,2,0],set23:[0,2,0],set24:[1,5,0,"",1]};function Sn(e){let[n,t,o,a,i]=ke[e],r=Math.abs(s[e]).toFixed(o).padStart(i+(o?1+o:0),"0");return J===e?`<div class="drum"><input type="number" min="${n}" max="${t}" step="${10**-o}" aria-label="输入${a}" value="${s[e]}" id="num">${a}${m("确定","commit",!1,"edit")}</div>`:`<div class="drum">${s[e]<0?"−":""}${[...r].map((p,l)=>p==="."?".":`<button class="digit" data-digit="${e}" data-inc="${10**(i-l-1+(l>i?1:0))}" aria-label="${a} 第${l+1}位" title="滚轮或上下拖动这一位，单击可输入">${p}</button>`).join("")}<small>${a}</small>${m("输入","edit:"+e,!1,"edit")}</div>`}function gn(){return window.self===window.top||document.fullscreenElement?0:Math.min(Math.round(innerHeight*.25),innerWidth<700?166:84)}function Cn(){const e="#ff4f1f",n="#0d0d0d",t="#eeede8",o=(g,b,c)=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${g} ${b}" preserveAspectRatio="none">${c}</svg>`,a=(g,b,c,f,E,$,d="")=>`<text x="${b}" y="${c}" textLength="${f}" lengthAdjust="spacingAndGlyphs" style="font:900 ${E}px var(--sans);fill:${$};${d}">${g}</text>`,i=(g,b,c,f,E)=>a(g,b,c,f,23,E,"font-family:var(--mono);font-weight:700"),r=(g,b,c,f,E)=>`<rect x="${g}" y="${b}" width="${c}" height="${f}" fill="${E}"/>`,p=(g,b)=>Array.from({length:g},(c,f)=>b(f)).join(""),l=(g,b,c)=>r(g-12,b-2,24,4,c)+r(g-2,b-12,4,24,c),x=o(1600,900,r(0,0,1600,900,n)+i("PHYSICAL CHEMISTRY",44,52,298,t)+i("VIBRATION SCALE",1314,52,242,t)+l(800,43,e)+a("PARTITION",40,286,1520,268,t)+r(0,319,1600,581,e)+i("§ 9.5",44,390,116,n)+i("SYS  /  09",1270,390,288,n)+a("MOTION",48,614,1504,273,n)+a("SCALE",48,840,1504,273,n)),u=o(1600,900,r(0,0,1600,900,n)+r(0,0,1600,302,e)+a("T",117,213,221,223,n,"font-family:var(--math);font-style:italic")+a("Θ",657,226,220,247,n,"font-family:var(--math);font-style:italic")+a("q",1171,227,312,238,n,"font-family:var(--math);font-style:italic")+[515,1062].map(g=>`<path fill="${n}" d="M${g} 70h22l-62 162h-22z"/>`).join("")+r(0,311,1600,260,t)+a("q = qₜ qᵣ qᵥ qₑ qₙ",236,516,1140,197,n,"font-family:var(--math);font-style:italic")+[100,1450].map(g=>p(5,b=>r(g+b*20,360,8,163,n))).join("")+a("零点移到哪",116,827,1248,208,t)+a("？",1378,830,181,213,e));function y(g){const b=g?t:n,c=g?n:t,f=g?"02":"01",E=415,$=408;let d=p(81,z=>{const A=(z-40)*3.375,Y=z%10===0?47:z%5===0?30:16;return`<path transform="rotate(${A} ${E} ${$})" stroke="${c}" stroke-width="${z%10===0?8:3}" d="M${E} 133v${Y}"/>`}),T=`<g transform="rotate(${g?-31:31} ${E} ${$})"><path fill="${e}" d="M394 197L415 112 436 197Z"/></g>`;return o(830,900,r(0,0,830,900,b)+i(g?"(02)  SHIFT":"(01)  RAW",41,58,224,c)+a(g?"移零":"原值",651,60,133,36,c,"font-weight:700")+r(40,87,746,3,c)+'<g class="jt-meter">'+d+T+`<circle cx="415" cy="408" r="292" stroke="${c}" stroke-width="2" fill="none"/>`+a(g?"q⁰":"q",290,487,208,220,c,"font-family:var(--math);font-style:italic;font-weight:700")+a("",505,405,76,138,c)+r(56,643,718,223,b)+'</g><g class="jt-h-value">'+a(g?"移零":"原值",77,821,274,119,c,"font-weight:800")+a(f,401,830,348,212,c)+'</g><g class="jt-v-value">'+a(g?"移零":"原值",225,672,380,86,c,"font-weight:700")+a(f,154,828,522,155,c)+"</g>"+r(44,863,742,4,c)+[56,772].map(z=>l(z,405,c)).join(""))}const k=o(720,720,p(120,g=>`<path transform="rotate(${g*3} 360 360)" d="M360 18v${g%10===0?24:g%5===0?15:7}" stroke="${g%30===0?e:"#777774"}" stroke-width="${g%10?1.4:2.8}"/>`)+'<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>');return`<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${x}</div><div class="jt-wall jt-bottom">${u}</div>
  <div class="jt-wall jt-l">${y(!1)}</div><div class="jt-wall jt-r">${y(!0)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${k}</div></div>
   <div class="jt-bar"><span><b></b> § 9.5</span><span>配分函数的计算</span></div>
   <div class="jt-headline">配分函数的计算</div>
   <div class="jt-engine">${un(1,!0)}</div>
   <div class="jt-enter">进入实验 <span>→</span></div>
  </div>
 </div>
 <div class="jt-shutter" aria-hidden="true"><div class="jt-mark">${p(9,g=>`<b style="--k:${[0,1,2,7,8,3,6,5,4][g]}"></b>`)}</div></div>`}let U=null;function Ue(){if(s.p!==1||F||U)return;const e=document.createElement("section");e.id="jt-room",e.setAttribute("role","button"),e.setAttribute("aria-label","物理化学。按空格或回车进入实验，Esc 跳过开场。"),e.tabIndex=0,e.innerHTML=Cn();const n=v(".jt-space",e),t=v(".jt-rear",e),o=v(".jt-engine",e),a=v(".jt-headline",e),i=new AbortController,r=(h,M,L,se={})=>h.addEventListener(M,L,{...se,signal:i.signal}),p=(h,M)=>n.style.setProperty("--"+h,M);let l=0,x=0,u=0,y=0,k=0,g=0,b=0,c="wait",f=0,E=0,$=null,d=0,T=!1,z=0,A=0;const Y=h=>V(h,0,1),$e=h=>h*h*(3-2*h);function Fe(){p("z",(k*g).toFixed(3)+"px"),p("ox",(50+l*7*(1-g)).toFixed(3)+"%"),p("oy",(50+x*7*(1-g)).toFixed(3)+"%")}function In(){if(c==="match")return ae();const h=gn();e.style.bottom=h+"px",e.style.boxShadow=h?"0 "+h+"px 0 var(--b)":"none";const M=e.clientWidth,L=e.clientHeight,se=M/L,_=se<.84,Le=_?.565:se<1.32?.49:.43,Ye=.95*L;k=Ye*(1/Le-1),p("f",Ye+"px"),p("d",k+"px"),p("u",Math.min(L/720,M/1280)+"px"),p("unit",Math.min(L/720,M/860)+"px"),e.classList.toggle("is-portrait",_),Fe()}function ue(){!b&&!T&&(b=requestAnimationFrame(pt))}function pt(h){b=0;const M=V(h-A,1,40);if(A=h,c==="scrub"){g+=(z-g)*(1-Math.exp(-M/110)),Fe(),Math.abs(z-g)>5e-4&&ue();return}if(c==="move"||c==="home"){const L=Y((h-E)/(c==="move"?1060*Math.max(.46,1-f):360));let se=$e(L),_=1/(1+(1-f)*k/(.95*e.clientHeight)),Le=_+se*((c==="move"?1:1/(1+k/(.95*e.clientHeight)))-_);if(g=Y(1-(1/Le-1)*(.95*e.clientHeight)/k),Fe(),L===1){if(c==="move")return lt();c="wait"}else return ue()}if(c==="wait"){const L=1-Math.exp(-M/164);l+=(u-l)*L,x+=(y-x)*L,Fe(),Math.abs(u-l)+Math.abs(y-x)>.001&&ue()}}function lt(){if(T)return;g=1,Fe(),c="match",e.classList.add("docked");const h=v("#page.p1 .plate .rig"),M=v("#page.p1 .hero");if(!h||!M||oe.matches||!a.animate)return ae();const L={duration:760,easing:"cubic-bezier(.65,0,.19,1)",fill:"both"},se=(_,Le,Ye)=>{const Ae=_.getBoundingClientRect(),Ne=Le.getBoundingClientRect(),dt=Ne.x+Ne.width/2-Ae.x-Ae.width/2,gt=Ne.y+Ne.height/2-Ae.y-Ae.height/2,ht=`translate(${dt}px,${gt}px) scale(${Ne.width/Ae.width},${Ne.height/Ae.height})`;_.animate([{transform:"none"},{transform:ht}],L),Ye&&_.animate([{opacity:1},{opacity:0}],{duration:150,delay:550,fill:"both"})};se(a,M,!0),se(o,h,!1),t.animate([{backgroundColor:"#0d0d0d"},{backgroundColor:"transparent"}],L),a.animate([{color:"#eeede8"},{color:getComputedStyle(M).color}],L);for(const _ of Q(".jt-instrument,.jt-bar,.jt-enter,.jt-flow",e))_.animate([{opacity:1},{opacity:0}],{duration:255,fill:"both"});N.classList.add("jt-landing"),e.animate([{opacity:1},{opacity:0}],{duration:170,delay:665,fill:"both"}).finished.then(ae,ae)}function ae(){T||(T=!0,i.abort(),cancelAnimationFrame(b),clearTimeout(d),e.remove(),U=null,N.inert=!1,N.classList.remove("jt-waiting","jt-landing"),ee.classList.remove("up"),s.p===1&&(q.setAttribute("tabindex","-1"),q.focus({preventScroll:!0}),q.removeAttribute("tabindex")))}function Me(){if(!(T||c==="match"||c==="move")){if(oe.matches)return ae();clearTimeout(d),e.classList.add("in-flight"),f=g,E=performance.now(),c="move",ue()}}function ct(h){if(oe.matches){h>0&&ae();return}if(clearTimeout(d),c!=="scrub"&&(z=g,A=performance.now()),z=Y(z+h),z>=.33)return Me();c="scrub",ue(),d=setTimeout(()=>{if(h>0&&z>.018)return Me();c="home",f=g,E=performance.now(),ue()},138)}r(window,"keydown",h=>{if(h.altKey||h.metaKey||h.ctrlKey)return;let M=h.key.toLowerCase();if(["g","n","q","r","end","home"].includes(M)){ae();return}if(!["f","d"].includes(M)&&[" ","enter","arrowright","arrowleft","arrowdown","arrowup","pagedown","pageup","escape"].includes(M)&&(h.preventDefault(),h.stopImmediatePropagation(),!h.repeat)){if(M==="escape")return ae();["arrowleft","arrowup","pageup"].includes(M)||h.shiftKey||Me()}},{capture:!0}),r(e,"pointermove",h=>{oe.matches||c!=="wait"||h.pointerType==="touch"||(u=V(2*h.clientX/e.clientWidth-1,-1,1),y=V(2*h.clientY/e.clientHeight-1,-1,1),ue())}),r(e,"pointerleave",()=>{u=y=0,c==="wait"&&ue()}),r(e,"pointerdown",h=>{h.isPrimary&&($=[h.clientX,h.clientY])}),r(e,"pointerup",h=>{!$||!h.isPrimary||(Math.max($[0]-h.clientX,$[1]-h.clientY)>32&&Me(),$=null)}),r(e,"click",Me),r(e,"wheel",h=>{if(h.ctrlKey||h.metaKey||(h.preventDefault(),c==="match"||!h.deltaY)||c==="move"&&(g>.82||h.deltaY>=-6))return;const M=h.deltaY*(h.deltaMode===1?18:h.deltaMode===2?e.clientHeight:1);Math.abs(M)<1.2||ct(M/Math.max(360,e.clientHeight*.78))},{passive:!1}),r(window,"resize",In),r(oe,"change",()=>{oe.matches&&ae()}),U={close:ae,enter:Me},N.inert=!0,N.classList.add("jt-waiting"),ee.classList.remove("up"),document.body.appendChild(e),In(),e.focus({preventScroll:!0})}function Hn(){return Se(640,640,'<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>'+D(144,e=>`<path transform="rotate(${e*2.5} 320 320)" stroke="${e%12?"var(--soft)":"var(--signal)"}" opacity="${e%12?.47:1}" stroke-width="${e%12?1.1:3}" d="M320 22v${e%12?e%3?6:12:22}"/>`)+dn("M0 320H640M320 0V640",.8,"var(--line)","none","10 7")+G(320,320,240,"none",.65,"1 8"),'class="dialImprint" aria-hidden="true"')}function Pn(){const t={g:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',n:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 7h8M8 11.5h8M8 16h4"/>',q:'<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9.4 8.1a2.6 2.6 0 1 1 4.3 2c-1 .8-1.7.9-1.7 2"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/>',d:'<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" stroke="none" fill="currentColor"/>'},o='.v-lab,button,a,input,textarea,select,summary,[contenteditable],[data-a],[data-digit],[data-tip],[data-drag],[data-slider],#hud,#layer,[role="slider"]';let a=null,i=null,r=null,p=null,l=0;const x=(d,T)=>window.addEventListener(d,T,!0),u=d=>{d.cancelable&&d.preventDefault(),d.stopImmediatePropagation()};function y(){a&&clearTimeout(a.timer),a=null}function k(d){y(),i&&(i.remove(),i=r=null,U?v("#jt-room").inert=!1:N.inert=!1,p?.focus?.({preventScroll:!0}),p=null,d&&(U?.close(),W(d)))}function g(){if(!a||F||J||a.p!==s.p||a.room!==U||H&&H.type!=="swipe"||v("#jt-room.in-flight"))return y();H?.id===a.id&&(H=null),clearTimeout(Ve),ee.classList.remove("up");const d=[["g","总览"],["q","问答"],["d",document.body.classList.contains("dark")?"浅色":"深色"],["n","备注"]];i=document.createElement("div"),i.id="jt-wheel-mask",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","快捷菜单");const T=([Y,$e])=>'<button type="button" data-wheel="'+Y+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+t[Y]+"</svg>"+$e+"</span></button>";i.innerHTML='<div class="jt-wheel-area"><div id="jt-wheel">'+d.map(T).join("")+'<button type="button" class="jt-wheel-center" aria-label="关闭快捷菜单，第 '+s.p+" 幕，共 "+I.total+' 幕">'+s.p+" / "+I.total+"</button></div></div>",p=document.activeElement,document.body.appendChild(i),r=v("#jt-wheel",i);const z=r.parentElement.getBoundingClientRect(),A=r.offsetWidth/2;r.style.left=V(a.x-z.left-A,0,z.width-2*A)+"px",r.style.top=V(a.y-z.top-A,0,z.height-2*A)+"px",a.open=!0,(U?v("#jt-room"):N).inert=!0,v(".jt-wheel-center",i).focus({preventScroll:!0}),i.addEventListener("click",Y=>{u(Y),k(Y.target.closest("[data-wheel]")?.dataset.wheel)})}function b(d){const T=r.getBoundingClientRect(),z=T.width/2,A=d.clientX-T.left-z,Y=d.clientY-T.top-z,$e=Math.hypot(A,Y);return $e<=z*.285||$e>z+10?"":Math.abs(A)>Math.abs(Y)?A>0?"q":"n":Y>0?"d":"g"}function c(d){if(l=0,!d.isPrimary||a){a&&H?.type==="swipe"&&(H=null),k();return}i||d.button!==0||!["touch","pen"].includes(d.pointerType)||F||J||H||d.target.closest(o)||d.target.closest("#jt-room.in-flight,#jt-room.preparing")||(a={id:d.pointerId,x:d.clientX,y:d.clientY,room:U,p:s.p,timer:setTimeout(g,440)})}function f(d){if(!a||d.pointerId!==a.id)return;const T=Math.hypot(d.clientX-a.x,d.clientY-a.y)>11;if(!a.open){T&&y();return}if(u(d),T&&(a.dragged=!0),a.dragged){const z=b(d);if(z===a.over)return;a.over=z;for(const A of Q("[data-wheel]",r))A.classList.toggle("aim",A.dataset.wheel===z)}}function E(d){if(!(!a||d.pointerId!==a.id)){if(!a.open){y();return}if(u(d),l=performance.now()+650,d.type==="pointercancel")return k();if(a.dragged||Math.hypot(d.clientX-a.x,d.clientY-a.y)>11)return k(b(d));y()}}x("pointerdown",c),x("pointermove",f),x("pointerup",E),x("pointercancel",E),x("click",d=>{d.detail&&performance.now()<l&&u(d)}),x("contextmenu",d=>{(a||i||d.pointerType==="touch"&&performance.now()<l)&&u(d)}),x("keydown",d=>{if(!i){y();return}const T=d.key.toLowerCase();if(T==="tab"){const z=Q("button",r),A=z.indexOf(document.activeElement);u(d),z[(A+(d.shiftKey?-1:1)+z.length)%z.length].focus({preventScroll:!0});return}if(T==="enter"||T===" "){u(d),k(document.activeElement?.dataset.wheel);return}u(d),T==="escape"?k():t[T]&&k(T)});const $=()=>{a?.open&&(l=performance.now()+650),k()};for(const d of["blur","resize","orientationchange","pagehide"])window.addEventListener(d,$);document.addEventListener("visibilitychange",()=>{document.hidden&&$()})}function _e(){const e=document.documentElement.clientWidth,n=document.documentElement.clientHeight;Ie=e/n<.84;let t=gn(),o=Ie?760:1280,a=Ie?1320:720;le=Math.min(e/o,(n-t)/a),N.classList.toggle("narrow",Ie),N.style.cssText=`width:${o}px;height:${a}px;top:${(n-t-le*a)/2}px;left:${(e-le*o)/2}px;transform:scale(${le})`}function zt(){let e=v(".expression",q);e&&(e.style.transform="",e.scrollWidth>e.clientWidth&&(e.style.transform="scale("+Math.min(1,(e.clientWidth-8)/(2*e.scrollWidth-e.clientWidth))+")"))}function ze(){let e=!!document.fullscreenElement;ee.innerHTML=[["←","prev"],[C(s.p)+" / "+I.total,"g"],["→","next"],["G 索引","g"],["N 讲稿","n"],["Q 问答","q"],["R 依据","r"],["D "+(document.body.classList.contains("dark")?"浅色":"深色"),"d"],["F "+(e?"退出全屏":N.classList.contains("focus")?"退出专注":document.fullscreenEnabled?"全屏":"专注"),"f"],["复原本页","reset"],["重新演示","restart"]].map(([n,t])=>m(n,t)).join("")}function Ze(){F||(ee.classList.add("up"),clearTimeout(Ve),Ve=setTimeout(()=>ee.classList.remove("up"),2100))}function hn(){pe.innerHTML="",F="",q.inert=Be.inert=ee.inert=!1}pe.addEventListener("pointerdown",e=>{const n=e.target.closest(".figure-window.magnified");if(!n||e.pointerType!=="mouse"||e.button!==0)return;const t=e.clientX,o=e.clientY,a=n.scrollLeft,i=n.scrollTop;n.setPointerCapture(e.pointerId),n.onpointermove=r=>n.scrollTo(a-(r.clientX-t)/le,i-(r.clientY-o)/le),n.onlostpointercapture=()=>{n.onpointermove=null,n.onlostpointercapture=null}});const O=I.total,Yn=S.map(e=>e.en),fn=e=>"cn entropy p"+e+(e===1?" isPoster":""),Ce=(e,n,t="")=>`<div class="cn-head"><span>${e}　/　${n}</span>${t}</div>`,xn=(e,n,t="")=>`<div class="cn-split ${t}"><div class="cn-left panel">${e}</div><div class="cn-side panel">${n}</div></div>`,Kn=(e,n)=>`<div><small>${e}</small><strong>${n}</strong></div>`,Bn=(e,n,t=1)=>`<div class="cn-param">${Ln(n,Sn(e))}${cn(e,ke[e][0],ke[e][1],t,n)}</div>`,Dn=(e,n=0,t=1)=>`<span class="cn-key" data-term="${e}">${n||e}</span>`,Wn=(e,n="",t="")=>`<div class="cn-eq ${t}"><div class="cn-expression">${e}</div>${n?`<small>〔${n}〕</small>`:""}</div>`,un=()=>Se(1e3,485,`<image href="${Z}" width="1000" height="485" preserveAspectRatio="xMidYMid meet"/>`,'class="rig" role="img" aria-label="振动配分温标仪"');function Vn(){return`<div class="opening poster posterMain"><div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">物理化学　/　第九章</div><div class="hero">配分函数的计算</div><div class="subtitle">把各种运动分别求和</div><div class="en">PARTITION FUNCTIONS</div></div>
 <div class="posterArt">${Hn()}<div class="plate">${un()}</div><div class="plateLabel"><span>§ 9.5　 /　 q　/　q⁰</span><b>振动配分温标仪</b></div></div>
 <div class="posterBottom"><span>物理化学　 /　 第七版 · 下册</span><b>T　 /　 Θ　 /　 q</b></div></div>`}const ce="currentColor",K="var(--signal)",mn="var(--paper)",je="var(--line)",Qe="var(--soft)",be=(e,n,t=360)=>Se(620,t,n,`class="en-fig" role="img" aria-label="${e}"`),j=(e,n,t,o="",a="middle")=>Ge(e,n,String(t).replace(/([)])[ᵥₜₛₚ]/g,i=>')<tspan dy="5" font-size="70%">'+{"ᵥ":"V","ₜ":"T","ₛ":"S","ₚ":"p"}[i[1]]+"</tspan>"),"en-"+(o||"label"),a),jt=(e,n,t,o=K)=>G(e,n,16,o,0)+Ge(e,n+6,t,"en-id"),Tt=(e,n,t,o,a,i)=>ye(e,n,t,n,1.7)+ye(e,n,e,o,1.7)+j(588,n+25,a,"math")+j(73,34,i,"math","end"),Jn=(e,n=48)=>Array.from({length:n+1},(t,o)=>e(o/n)),Xn=e=>e.map(([n,t])=>n.toFixed(2)+" "+t.toFixed(2)).join("L"),Gn=(e,n=2,t=ce,o="")=>dn("M"+Xn(e),n,t,"none",o);function qt(e,n){return be("推导路径",D(4,t=>{const o=48+t*86;return(t?ye(89,o-58,89,o-24):"")+G(89,o,21,t===n?K:mn)+j(89,o+6,"0"+(t+1))+X(129,o+27,558,o+27,t===n?3:1,"",t===n?K:je)+j(140,o+7,e[t],t===n?"accent":"math","start")}))}function de(e,n,t,o,a,i,r,p=4,l=4){const x=c=>101+432*(c-o)/(a-o),u=c=>264-200*(c-i)/(r-i),y=c=>String(+c.toFixed(4)).replace("-","−"),k=j(96,30,t,"label","start")+j(574,30,e,"accent","end")+D(l+1,c=>{const f=i+(r-i)*c/l;return j(73,u(f)+4,y(f),"unit","end")+X(101,u(f),533,u(f),1,"3 5",je)})+D(p+1,c=>{const f=o+(a-o)*c/p;return j(x(f),290,y(f),"unit")+X(x(f),264,x(f),271,2)})+ye(101,265,567,265)+ye(101,265,101,47)+j(316,319,n);return{frame:k,X:x,Y:u,series:(c,f=ce,E=2.8,$="")=>Gn(Jn(d=>{const T=o+(a-o)*d;return[x(T),u(c(T))]},90),E,f,$),point:(c,f)=>X(x(c),u(f),x(c),264,1.5,"5 4",K)+X(101,u(f),x(c),u(f),1.5,"5 4",K)+G(x(c),u(f),6,K,0),draw:(c,f)=>be(e,k+c+j(310,350,f,"unit"))}}function bn(e,n,t,o,a,i=1,r=n.length-1){return be(e,j(310,38,e)+D(5,l=>X(112+362*l/4,61,112+362*l/4,296,1,"3 4",je))+D(n.length,l=>{const x=62+(l+.5)*235/n.length;return j(95,x+6,n[l],"label","end")+Re(112,x-13,362*t[l]/o,26,l===r?K:ce,0)+j(489,x+6,w(t[l],i),"label","start")})+X(112,296,474,296,2)+j(310,338,a))}function He(e,n,t){return be(e,j(310,29,e,"accent")+D(4,o=>{const a=76+o*76;return(o?ye(86,a-54,86,a-25):"")+G(86,a,20,t===o?K:mn,2)+j(86,a+6,C(o+1))+j(137,a+6,n[o],t===o?"accent":"label","start")+X(137,a+23,575,a+23,t===o?2:1,"",t===o?K:je)}))}const wn=[["H₂",85.4,5983],["N₂",2.863,3352],["O₂",2.069,2239],["CO",2.766,3084],["NO",2.393,2699],["HCl",15.02,4151],["HBr",12.011,3681],["HI",9.125,3208],["Cl₂",.35,798],["Br₂",.118,465],["I₂",.0537,307]];function Un(e){return[["T / K",w(e.T,2)],["qᵥ",w(e.q,5)],["qᵥ⁰",w(e.q0,5)]]}function Te(e,n,t=!1){const o=e/n,a=Math.exp(-o),i=Math.sqrt(a),r=j(310,24,"振动特征温度 "+e+" K　/　T = "+w(n,1)+" K","accent")+D(2,p=>{const l=64+285*p;return j(l+110,63,p?"基态为零":"保留零点能")+D(4,x=>{const u=a**x*(p?1:i),y=101+x*36;return j(l,y+5,"v"+x,"unit")+Re(l+27,y-9,115,17,Qe,1,je)+Re(l+27,y-9,115*u,17,p?K:ce,0)+j(l+155,y+5,w(u,4),"unit","start")})})+j(310,253,"每栏表示单项权重，仪表包含无限项之和","unit");return t?r:be("振动配分函数",'<g transform="translate(0 39)">'+r+"</g>"+j(310,336,"只改变能量零点，各项间的比值不变","unit"))}function vn(e){const n=en.state(s.amount,e);return Te(n.theta,n.T,!0)}function _n(e){const n=[.5,1,2][e],t=[1,Math.exp(-n)],o=[1,Math.exp(-.5),Math.exp(-1)];return be("两种独立运动的配对",j(310,36,"每格等于行权重乘列权重","accent")+o.map((a,i)=>j(220+131*i,89,w(a,3))).join("")+t.map((a,i)=>j(90,151+83*i,w(a,3))+o.map((r,p)=>Re(165+131*p,112+83*i,110,64,Qe,1,je)+j(220+131*p,152+83*i,w(a*r,4),"accent")).join("")).join("")+j(310,327,"六格相加，等于两个方向各自求和后相乘","unit"))}function Zn(e){const n=de("一维平动","量子数 n","单项权重",0,Math.ceil(3/e),0,1,3,4);return n.draw(n.series(t=>Math.exp(-((e*t)**2)),ce,1.7)+D(Math.ceil(3/e),t=>G(n.X(t+1),n.Y(Math.exp(-((e*(t+1))**2))),3,K,0)),"橙点从一开始，积分用连续曲线近似")}function yn(e){const n=Math.max(5,Math.ceil(3*Math.sqrt(e))),t=Array.from({length:n+1},(a,i)=>(2*i+1)*Math.exp(-i*(i+1)/e)),o=de("线形刚性转子","J","各项权重",0,n,0,Math.ceil(Math.max(...t)),4,4);return o.draw(t.map((a,i)=>X(o.X(i),264,o.X(i),o.Y(a),2,"",K)+G(o.X(i),o.Y(a),3,ce,0)).join(""),"示意前几项　/　未作对称数修正")}function kn(e){return be("旋转半圈后的重合",j(310,37,e?"氮分子":"一氧化碳","accent")+D(2,n=>{const t=120+107*n;return j(95,t+6,n?"半圈后":"原来")+X(235,t,413,t,6)+D(2,o=>G(235+o*178,t,37,Qe,2)+j(235+o*178,t+6,e?"N":o===n?"C":"O","math"))})+j(310,329,e?"旋转半圈与原来重合，σ = 2":"旋转整圈才与原来重合，σ = 1","unit"))}function Qn(e){const n=wn[e],t=de("两类特征温度","lg (温度 / K)","",-2,4,0,3,6,3);return t.draw([n[1],n[2]].map((o,a)=>X(101,t.Y(2-a),t.X(Math.log10(o)),t.Y(2-a),4,"",a?K:ce)+G(t.X(Math.log10(o)),t.Y(2-a),6,a?K:ce,0)+j(277,t.Y(2-a)-15,(a?"振动 ":"转动 ")+o+" K","unit")).join(""),n[0]+"　/　表 9.5.1 中的第 "+(e+1)+" 项")}const ge=Object.fromEntries(S.filter(e=>e.route||e.id===I.pages.at(-1).id).filter(e=>e.id!=="E03").map(e=>[+e.id.slice(1),3])),en=me,zn=["NO","Cl₂","I₂"],w=(e,n=2)=>(Math.abs(e)<1e-12?0:e).toFixed(n).replace("-","−");function jn(e){const n=en.state(s.amount,e),t=s.lock&&en.state(s.lock.amount,s.lock.phase);return'<div class="cn-metrics">'+Un(n).map(([o,a])=>Kn(o,a)).join("")+"</div>"+Xe(t?"锁定 · "+zn[s.lock.amount]+"　"+t.read:"振动特征温度 "+n.theta+" K　/　基态概率 "+w(100/n.q0,3)+"%")}function et(){return xn(Ce("观察","振动配分温标仪",m(s.vector?"三维装置":"切换线稿","vector",s.vector))+'<div class="cn-machine" data-drag="cylinder">'+Se(620,263,vn(s.phase),'class="rig en-fig" aria-label="振动配分温标仪"')+'</div><div class="ec-live">'+jn(s.phase)+"</div>",Ce("切换","选择双原子分子")+'<div class="va-labels">'+ln(zn.map((e,n)=>[n,e]),"amount",s.amount)+'</div><div class="cn-phase"><div>'+m("起点","phase:0")+m("1/4","phase:0.25")+m("半程","phase:0.5")+m("3/4","phase:0.75")+m("终点","phase:1")+"</div>"+cn("phase",0,1,1e-4,"温度从 200 K 调到 600 K")+'</div><div class="between">'+m(ne?"暂停":s.phase===1?"重新演示 ▷":s.phase?"继续演示 ▷":"开始演示 ▷","play",!1,"major")+m("复原","origin")+m(s.lock?"解锁":"锁定","lock",!!s.lock)+m("撤销","undo",!1,"",te.length?"":"disabled")+"</div>"+Xe("停在四分之一处比较 300 K。qᵥ 保留零点能，qᵥ⁰ 把振动基态取作零，两者表示同一套振动能级。"))}const Tn=[["改取基态为零，能改变粒子的平衡占据比例吗？","不能","同一个平移因子在分子和分母中抵消。",7],["同核双原子的转动能直接套用异核高温式吗？","不能","还要除以对称数二。",15],["一个振动模式的配分函数能小于一吗？","能","保留零点能时，低温下每项都可能很小。",20]],nt=[["独立运动的配分函数相加得到总配分函数。",!1,"能量相加，指数因子相乘，各项独立求和。",5],["宏观容器中的平动配分函数与体积成正比。",!0,"三方向的长度相乘得到体积。",10],["电子处在基态时，基态取零的电子配分函数必为一。",!1,"还要看电子基态的简并度。",22]],tt={4:"set4",5:"set5",6:"set6",7:"set7",8:"set8",9:"set9",10:"set10",11:"set11",12:"set12",13:"set13",14:"set14",15:"set15",16:"set16",17:"set17",18:"set18",19:"set19",20:"set20",21:"set21",22:"set22",23:"set23",24:"set24"};function at(e,n,t,o,a,i){switch(e){case 4:{o("0.5 kT","1 kT","2 kT");const r=[.5,1,2][n],p=1+Math.exp(-r),l=1+Math.exp(-.5)+Math.exp(-1);i(_n(n),["ε = ε_A + ε_B","g = g_A g_B","q_A = "+w(p,4)+"，q_B = "+w(l,4),"q = "+w(p*l,4)],["第一种运动的激发能可以改变。","独立选择的态数相乘。","分别求两组权重的和。","可直接对照图中的六项。"]);break}case 5:{o("平动","转动","振动"),i(He(S[e-1].title,["总能量分解","简并度分解","各指标独立求和","五个配分函数相乘"],t),["ε = εₜ + εᵣ + εᵥ + εₑ + εₙ","g = gₜ gᵣ gᵥ gₑ gₙ",["qₜ = Σ gₜ exp(−εₜ/kT)","qᵣ = Σ gᵣ exp(−εᵣ/kT)","qᵥ = Σ gᵥ exp(−εᵥ/kT)"][n],"q = qₜ qᵣ qᵥ qₑ qₙ"],["忽略各类运动的耦合。","只数当前组合。","依次对各运动自己的能级求和。","多重求和按分配律拆成乘积。"]);break}case 6:{a("基态能量比");const r=de("能量参照","ε₀ / kT","q / q⁰",0,5,0,1,5,4);i(r.draw(r.series(p=>Math.exp(-p))+r.point(n,Math.exp(-n)),"图中只示基态能量非负的情形"),["εᵢ⁰ = εᵢ − ε₀","q = exp(−ε₀/kT) q⁰","q⁰ = exp(ε₀/kT) q","q / q⁰ = "+w(Math.exp(-n),5)],["所有能量减同一常数。","把原能量写成相对能量加基态能。","移项得到反向换算。","原基态能为零时两者相等。"]);break}case 7:{a("温度 / K");const r=6626e-37*5602e10/(2*1381e-26),p=x=>Math.exp(r/x),l=de("NO 频率数据","T / K","qᵥ⁰ / qᵥ",250,500,0,225,5,3);i(l.draw(l.series(p)+l.point(n,p(n)),"例 9.5.1　/　按给定常数直接计算"),["εᵥ₀ = hν/2","εᵥ₀ / kT = "+w(r/n,4),"qᵥ⁰ / qᵥ = "+w(p(n),1),"wᵢ⁰/q⁰ = wᵢ/q"],["谐振子基态有半份能量。","频率用每秒，温度用开尔文。","教材把中间指数舍入到 4.480，给出约 88.2。","wᵢ 代表含简并度的权重。"]);break}case 8:{o("x 方向","y 方向","z 方向");const r="abc"[n];i(He(S[e-1].title,["从三元组开始","能量按三方向相加","把指数写成三个因子","每个正整数独立求和"],t),["qₜ = Σ exp(−εₜ/kT)","A² = h²/(8mkT"+r+"²)","q_"+"xyz"[n]+" = Σ exp(−A²n²)","qₜ = q_x q_y q_z"],["此处按态求和。","a、b、c 分别为三个边长。","n 从一加到无穷。","可分别进行一维近似。"]);break}case 9:{a("参数 A");const r=Array.from({length:150},(p,l)=>Math.exp(-((n*(l+1))**2))).reduce((p,l)=>p+l,0);i(Zn(n),["q_x = Σ exp(−A²n²)","离散和 "+w(r,5),"q_x ≈ ∫₀^∞ exp(−A²n²) dn","积分 "+w(Math.sqrt(Math.PI)/2/n,5)],["此处第一项 n 等于一。","示例累加到一百五十项。","A 很小时，漏算或多算的端点贡献相对较小。","高斯积分给出根号 π 除以 2A。"]);break}case 10:{a("体积比");const r=de("平动配分函数","体积比","相对值",.5,3,0,3,5,3);i(r.draw(r.series(p=>p)+r.point(n,n),"保持温度和粒子质量不变"),["q_x ≈ a√(2πmkT)/h","qₜ = q_x q_y q_z","qₜ ≈ V(2πmkT/h²)³ᐟ²","新旧比值 "+w(n)],["把 A 的表达式代回。","三个方向的公式相似。","a、b、c 的乘积为 V。","只把体积乘所选倍数。"]);break}case 11:{a("温度 / K");const r=l=>1e-32*(2*3.14*6634e-29*1381e-26*l/6626e-37**2)**1.5,p=de("氩原子的平动","T / K","qₜ / 10²⁶",200,500,0,6,3,3);i(p.draw(p.series(r)+p.point(n,r(n)),"固定体积 10⁻⁶ m³"),["m = M/N_A = 6.634 × 10⁻²⁶ kg","qₜ = "+w(r(n),3)+" × 10²⁶","fₜ = qₜ¹ᐟ³","fₜ = "+w(Math.cbrt(r(n)*100),3)+" × 10⁸"],["按 39.948 克每摩尔换算。","圆周率按原例取 3.14。","三个自由度取几何平均。","与教材末位的微小差别来自舍入。"]);break}case 12:{a("温度比 T/Θᵣ"),i(yn(n),["Θᵣ = h²/(8π²Ik)","g_J = 2J + 1","w_J = g_J exp[−Θᵣ J(J+1)/T]","qᵣ = Σ w_J"],["Θᵣ 的量纲为温度。","考虑角动量取向。","随 J 增大，指数衰减逐渐占优势。","从 J 等于零算起。"]);break}case 13:{a("表中序号");const r=wn[n-1];i(Qn(n-1),["所选 "+r[0],"Θᵣ = "+r[1]+" K","Θᵥ = "+r[2]+" K","T/Θᵣ = "+w(300/r[1],2)],["按原表顺序。","数值小有利于采用高温近似。","比较振动特征温度与实际温度。","这里只固定实际温度为 300 K。"]);break}case 14:{a("温度比 T/Θᵣ");const r=Array.from({length:180},(p,l)=>(2*l+1)*Math.exp(-l*(l+1)/n)).reduce((p,l)=>p+l,0);i(yn(n),["量子求和 "+w(r,5),"x = J(J + 1)","dx = (2J + 1) dJ","积分 T / Θᵣ = "+n],["数值取前一百八十项。","仅在线形刚性转子高温近似下换成积分。","把简并度吸收入 dx。","指数函数从零积到无穷。"]);break}case 15:{o("CO","N₂"),i(kn(n),["σ = "+(n+1),"qᵣ ≈ T/(σΘᵣ)","qᵣ ≈ 8π²IkT/(σh²)","fᵣ = √qᵣ"],["先判能重合几次。","除去等价取向。","代回特征温度。","对两个转动自由度取几何平均。"]);break}case 16:{a("温度 / K");const r=l=>l/5.78,p=de("氮分子的转动","T / K","qᵣ",200,400,0,80);i(p.draw(p.series(r)+p.point(n,r(n)),"按题给转动惯量取 Θᵣ 约 2.89 K"),["Θᵣ = h²/(8π²Ik) ≈ 2.89 K","σ = 2","qᵣ ≈ "+w(r(n),3),"fᵣ ≈ "+w(Math.sqrt(r(n)),3)],["给定转动惯量先换算特征温度。","氮气是同核双原子分子。","温度远高于特征温度。","配分函数无量纲。"]);break}case 17:{o("NO","Cl₂","I₂");const r=[2699,798,307][n];i(Te(r,300),["Θᵥ = hν/k","εᵥ = (v + 1/2)hν","qᵥ = Σ exp[−(v + 1/2)Θᵥ/T]","首项 "+w(Math.exp(-r/600),6)],["温度固定为 300 K。","振动量子数从零开始。","各级不简并。","取出所有项都有的因子。"]);break}case 18:{a("温度 / K");const r=Math.exp(-798/n);i(Te(798,n),["x = exp(−Θᵥ/T) = "+w(r,5),"S = 1 + x + x² + …","(1 − x)S = 1","qᵥ = √x/(1 − x) = "+w(Math.sqrt(r)/(1-r),5)],["以氯分子为例。","把首项单独提出。","相邻两项错位相减。","放回首项根号 x。"]);break}case 19:{o("NO","Cl₂","I₂");const r=[2699,798,307][n],p=Math.exp(-r/300);i(Te(r,300),["qᵥ⁰ = exp(Θᵥ/2T) qᵥ","qᵥ⁰ = 1/(1 − x)","qᵥ⁰ = "+w(1/(1-p),6),"基态概率 "+w(100*(1-p),3)+"%"],["消去半个振动量子。","x 为相邻项的比。","各项从一开始累加。","以一除以新的配分函数。"]);break}case 20:{a("温度 / K");const r=Math.exp(-2699/n);i(Te(2699,n),["Θᵥ/T = "+w(2699/n,5),"qᵥ = "+w(Math.sqrt(r)/(1-r),7),"qᵥ⁰ = "+w(1/(1-r),7),"激发概率 "+w(r*100,5)+"%"],["按本例给定的特征温度。","保留振动零点能。","基态作零。","从一减去基态概率。"]);break}case 21:{o("NO","Cl₂","I₂");const r=[2699,798,307],p=l=>Math.exp(-l/300);i(bn("振动激发概率",["NO","Cl₂","I₂"],r.map(p),.4,"300 K，按表中振动特征温度计算",6,n),["Θᵥ = "+r[n]+" K","x = "+w(p(r[n]),6),"基态 "+w(1-p(r[n]),6),"激发 "+w(p(r[n]),6)],["比较不同的双原子分子。","相邻项之比。","零振动态概率。","所有激发振动态概率之和。"]);break}case 22:{o("非简并","O₂","NO");const r=[1,3,2][n];i(bn("电子基态简并度",["单重","O₂","NO"],[1,3,2],3,"仅保留电子基态的模型",0,n),["qₑ ≈ g₀ exp(−ε₀/kT)","qₑ⁰ ≈ g₀","g₀ = "+r,"qₑ⁰ ≈ "+r],["省略高激发项。","以电子基态为零。","区分物种。","若有低激发态可占据须扩大求和。"]);break}case 23:{o("单重","二重","四重"),i(He(S[e-1].title,["只保留核基态","保留统计权重","重设能量零点","得到常数因子"],t),["示例 g₀ = "+2**n,"qₙ ≈ g₀ exp(−ε₀/kT)","qₙ⁰ ≈ g₀","核因子约为 "+2**n],["示例为假设的核基态简并度。","ε₀ 在这里指核基态能量。","只保留简并度。","只在核激发可忽略时成立。"]);break}case 24:{a("运动序号");const r=n-1;i(He(S[e-1].title,["平动与转动","振动","电子与核","全部相乘"],t),["当前 "+["平动","转动","振动","电子","核"][r],["宏观体积","线形高温","一维谐振子","仅电子基态","仅核基态"][r],["V(2πmkT/h²)³ᐟ²","T/(σΘᵣ)","1/[1 − exp(−Θᵥ/T)]","电子基态简并度","核基态简并度"][r],"q⁰ = qₜ⁰ qᵣ⁰ qᵥ⁰ qₑ⁰ qₙ⁰"],["按表 9.5.2 的次序切换。","先查假设。","第三行统一取相应基态作零。","最后还需检查各运动是否可以独立近似。"]);break}}}const qn=e=>tt[e];function ot(e){if(e===3)return et();const n=ve(e),t=qn(e),o=s[t],a=S[e-1].en;let i,r,p,l;at(e,o,n,(...b)=>p='<div class="va-labels">'+ln(b.map((c,f)=>[f,c]),t,o)+"</div>",b=>p=Bn(t,b,10**-ke[t][2]),(b,c,f)=>{i=b,r=c,l=f});const k=b=>b.replace(/\^([−+∞0-9-]+)/g,"<sup>$1</sup>").replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,"<sub>$1</sub>"),g=r.slice(0,n+1).map((b,c)=>{const f=new Map,E=b.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map(($,d)=>{if(d%2===0)return k($);const T=f.get($)||0;f.set($,T+1);const A=/^(Pa|kPa|bar|J|kJ|mol|kg|K|m|m³|L|N|W|s|Hz|S|pH|ln|exp|THz)$/.test($)?'<span class="u">'+$+"</span>":k($);return c===n?Dn($+T,A):A}).join("");return Wn(b.length>19?'<span class="'+(b.length>31?"eq-tiny":b.length>25?"eq-long":"eq-wide")+'">'+E+"</span>":E,"",c===n?"cn-result":"")}).join("");return xn(Ce(C(e),a,m("重置","reset"))+'<div class="en-plate">'+i+"</div>"+p,Ce("推演",C(n+1)+"　/　04")+'<div class="ec-work">'+g+"</div>"+Xe(k(l[n]))+En(e),"ec")}function rt(e){const n=e===2,t=e===B(O-1),o=ve(e),a=(t?nt:Tn).map(([r,p,l,x],u)=>{const y=t?s.revealed[u]:u<o,k=t?s.quiz[u]:s.guess[u],g=t?k===+p:k===p,b=(t?["不成立","成立"]:["能","不能","存疑"]).map((c,f)=>m(c,(t?"quiz:":"guess:")+u+":"+f,t?k===f:k===c,"",n&&s.frozen?"disabled":"")).join("");return`<div class="cn-question"><strong>${C(u+1)}</strong><div><h3>${r}</h3>${y?`<p><b>${t?g?"正确":"再想一想":p}</b>　${l}</p>`:""}</div><div class="cn-choices">${n||t?`<div class="group">${b}</div>`:`<small>初猜　${k??"未作答"}</small>`}
  ${t?y?m("回到证据 ↗","review:"+x):m("核对","reveal:"+u,!1,"major",k==null?"disabled":""):n?"":m(y?"回看证据 ↗":"揭晓 →",y?"review:"+x:"jump:"+(u+1))}</div></div>`}).join(""),i=n?`<div class="cn-routes">${I.routes.map((r,p)=>m(`<span>${s.done[r.id]?"✓":C(p+1)}</span>${r.id}　→`,"go:"+r.pages[0],s.done[r.id])).join("")}</div><div class="between">${m(s.frozen?"重做初猜":"标记存疑项","unlock")}${we.every(r=>s.done[r])?m("核对初猜 →","go:"+O,!1,"major"):m("按顺序开始 →","go:"+I.routes[0].pages[0],!1,"major")}</div>`:t?`<div class="between"><strong>已核对　${Object.keys(s.revealed).length} / 3</strong>${m("回看初猜 →","go:"+O,!1,"major")}</div>`:`<div class="between"><b>${o===3?"先说条件，再说结论。":"先说出理由，再揭晓下一项。"}</b>${En(e)}</div>`;return`<div class="cn-review"><div class="panel cn-questions">${a}</div>${i}</div>`}function En(e){const n=ve(e);return`<div class="cn-steps">${m("←","step:-1",!1,"",'aria-label="上一步" '+(n?"":"disabled"))}<div>${D(ge[e]+1,t=>m(C(t+1),"jump:"+t,t===n,"",'aria-label="第'+(t+1)+'步"'))}</div>${n===ge[e]&&e===B(O)?m("返回主线","go:"+re(2),!1,"major"):m(n===ge[e]?"下一幕 →":"下一步 →",n===ge[e]?"next":"step:1",!1,"major")}</div>`}function nn(e){const n=B(e);if(n===1)return Vn();const t=[2,B(O-1),B(O)].includes(n)?rt(n):ot(n);return`<header><div class="corner"><span>§ 9.5　/　${C(e)} — ${Yn[n-1]}</span><strong>${n===2?"主线总览":e>=re(B(O-1))?"课堂小结":"第"+"一二三四五六七八"[Oe(e)]+"段　/　"+we[Oe(e)]}</strong></div><h1><span>${S[e-1].title}</span></h1><p>${S[e-1].body}</p></header><div class="content">${t}</div>`}function P(e=!1,n=""){const t=s.p,o=t!==pn,a=new Map;!o&&!oe.matches&&e&&Q("[data-term],.cn-eq,.cn-question",q).forEach((l,x)=>a.set(l.dataset.term||l.className+x,l.getBoundingClientRect()));const i=document.activeElement?.dataset?.slider,r=Q(".digit",q).map(l=>l.textContent);if(q.className=fn(t),n){const l=document.createElement("div");l.innerHTML=nn(t);const x=v(".cn-split",q),u=v(".cn-split",l);for(const y of Q(".cn-left,.cn-side",x)){const k=v("."+y.classList[0],u);y.querySelector('[data-slider="'+n+'"]')?[...y.children].forEach((g,b)=>{const c=k.children[b];if(g.matches('[data-slider="'+n+'"]')||g.querySelector('[data-slider="'+n+'"]')){const f=v('[data-slider="'+n+'"]',g);if(f)for(const E of[...g.children])E!==f&&!E.contains(f)&&(E.innerHTML=c.children[[...g.children].indexOf(E)].innerHTML)}else g.innerHTML=c.innerHTML}):y.replaceChildren(...k.childNodes)}return}q.innerHTML=nn(t),t===1&&q.insertAdjacentHTML("beforeend",'<div class="jt-actions">'+m("先做判断 →","go:"+re(2))+m("↻  重播开场","room")+"</div>"),e&&!oe.matches&&(Q("[data-term],.cn-eq,.cn-question",q).forEach((l,x)=>{const u=a.get(l.dataset.term||l.className+x),y=l.getBoundingClientRect(),k=u?"translate("+(u.x-y.x)/le+"px,"+(u.y-y.y)/le+"px)":"translateY(12px)";l.animate([{transform:k,opacity:l.dataset.term?.length&&u?1:.17},{transform:"none",opacity:1}],{duration:450,easing:"cubic-bezier(.2,.72,.28,1)"})}),Q(".cn-stack i,.cn-bar i",q).forEach(l=>l.animate([{transform:"scaleX(.3)"},{transform:"none"}],{duration:360})),Q(".digit",q).forEach((l,x)=>{r[x]!==l.textContent&&l.animate([{transform:"translateY(9px)",opacity:.5},{transform:"none",opacity:1}],{duration:185})})),o&&q.classList.add("arrive"),i&&!o&&!J&&v('[data-slider="'+i+'"]',q)?.focus({preventScroll:!0});const p=Rn.indexOf(t);Be.innerHTML=`<span class="credit">物理化学 / <span class="eq-full">配分函数的计算</span><span class="eq-brief">统计热力学</span> / § 9.5<span class="speaker">${t<3?"引言":t>=re(B(O-1))?"小结":we[Oe(t)]}</span></span>${s.back?m("↩ 返回第 "+C(s.back)+" 幕","return",!1,"major"):p<0?"":m("继续直读 →","next")+m("记录 "+C(p+1)+" 并回总览","record",!1,"major")}<b class="mono">${C(t)} / ${O}</b>`,v("#progress").style.width=100*t/O+"%",pn=t,ze()}function R(){ne&&(cancelAnimationFrame(Je),ne=!1);const e=v("[data-a=play]",q);e&&(e.textContent=s.phase===1?"重新演示 ▷":s.contact===0?"开始演示 ▷":"继续演示 ▷")}function he(e){s.phase=V(e,0,1),s.contact=+!!s.phase;const n=s.phase;v(".cn-machine>svg.rig",q).innerHTML=vn(n),v(".ec-live",q).innerHTML=jn(n),v("[data-slider=phase]",q).value=s.phase,ne||R()}function $n(){if(ne)return R();if(xe(),s.phase>=1&&he(0),oe.matches)return he(1);ne=!0;const e=performance.now(),n=s.phase;v("[data-a=play]",q).textContent="暂停";const t=o=>{if(ne){if(he(n+(o-e)/5500),s.phase===1)return R();Je=requestAnimationFrame(t)}};Je=requestAnimationFrame(t)}let Pe="",tn=null;function an(){if(F.startsWith("scan")&&Pe){const e=Pe;return Pe="",on(e)}hn(),tn?.focus?.({preventScroll:!0}),tn=null}function on(e){F||(tn=document.activeElement),e.startsWith("scan")&&(Pe=F),R(),F=e,ee.classList.remove("up"),q.inert=Be.inert=ee.inert=!0;const n=s.p,t=S[n-1],o=i=>`<div class="between"><h2>${i}</h2>${m("关闭　Esc","close")}</div>`;let a="";if(e==="restart"&&(a=`<section class="panel confirm"><h2>重新演示</h2><p>清空本节预测、实验和进度，回到封面。</p><div class="group">${m("取消","close")}${m("从头开始","fresh",!1,"major")}</div></section>`),e.startsWith("scan")){const i=e==="scan:1",r=i?Te(2699,300):kn(1);a=`<section class="panel origBox sfFig"><div class="between"><h2>${i?"振动权重":"转动对称数"}</h2><div class="group">${m("放大 +","zoomFigure",!1,"",'aria-pressed="false"')}${m("关闭　Esc","close")}</div></div>
   <div class="figure-window" tabindex="0"><div class="original">${r}</div></div><small>据教材 § 9.5　/　自拟教学示例。放大后可拖动。</small></section>`}e==="g"&&(a=`<section class="index">${o("全页索引　/　"+O+" 幕")}<div class="grid">${I.pages.map(({page:i,title:r})=>`<div tabindex="0" role="button" data-a="go:${i}" class="thumb ${i===n?"now":""}"><div inert class="mini"><div class="surface ${fn(i)}">${nn(i)}</div></div><span>${i>=3&&i<re(B(O-1))&&s.done[we[Oe(i)]]?"● ":""}${C(i)}　${r}</span></div>`).join("")}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`),e==="n"&&(a=o("讲稿　/　"+C(n))+`<h3>${t.title}</h3><p>${t.body}</p><h3>演示与讲解</h3><p>${t.note}</p><h3>追问　/　${t.q}</h3><p>${t.a}</p>${n<O?"<h3>下一幕</h3><p>"+S[n].title+"</p>":""}${m("教材依据 ↗","r")}`),e==="q"&&(a=o("课堂问答")+`<div class="group">${["当前内容","全部问题"].map(i=>m(i,"filter:"+i,i===We)).join("")}</div>`+S.map((i,r)=>We==="当前内容"&&i.route!==t.route?"":`<details ${r===n-1?"open":""}><summary>${i.q}</summary><p>${i.a}</p>${m("回到第 "+C(r+1)+" 幕 ↗","go:"+(r+1))}</details>`).join("")),e==="r"&&(a=o("教材与演示依据")+`<h3>本幕　/　第 ${t.source} 页</h3><p>天津大学《物理化学》第七版下册，第九章 § 9.5，第 420–430 页。</p><h3>实验依据</h3><p>式 9.5.1 至 9.5.21、表 9.5.1 与 9.5.2、例 9.5.1 至 9.5.4。例 9.5.1 直接使用题给频率，例 9.5.4 按题给振动特征温度。转动积分近似限于高温下的线形刚性转子，振动按一维谐振子。</p>
<div class="group">${m("振动权重 ↗","scan:1")}${m("转动对称数 ↗","scan:2")}</div>`),pe.innerHTML=["n","q","r"].includes(e)?`<section class="drawer">${a}</section>`:a,pe.dataset.kind=e,pe.querySelector("button")?.focus({preventScroll:!0})}function fe(e){R(),hn(),U?.close(),J="",H=null,ie()===2&&!s.frozen&&e!==re(2)&&(s.step[B(O)]=0),ie()===2&&e!==re(2)&&Object.keys(s.guess).length&&(s.frozen=!0),s.back===e&&(s.back=0),Ee="",s.p=V(e,1,O),P()}function rn(e){const n=ie();n in ge&&(e=s.step[n]=V(e,0,ge[n]),P(!0))}const Mn=()=>({amount:s.amount,phase:s.phase,contact:s.contact});function xe(){if(ie()!==3)return;const e=Mn(),n=te.at(-1);if(n&&Object.keys(e).every(o=>e[o]===n[o]))return;te.push(e),te.length>60&&te.shift();const t=v("[data-a=undo]",q);t&&(t.disabled=!1)}function qe(e,n,t=!1,o=!1){if(!ke[e]||!Number.isFinite(n))return;const[a,i,r]=ke[e];!t&&s[e]!==+V(n,a,i).toFixed(r)&&xe(),s[e]=+V(n,a,i).toFixed(r),e==="amount"&&ie()===3&&R(),J="",P(!o,o?e:"");const p=v("[data-a=undo]",q);p&&(p.disabled=!te.length)}function it(){R(),J="";const e=ie(),n=De(),t={2:["guess","frozen"],3:["phase","contact","vector","amount","lock"],[B(O-1)]:["quiz","revealed"]};for(const o of t[e]||[qn(e)])o&&(s[o]=n[o]);e===3&&(te=[]),s.step[e]=0,P()}function W(e){const[n,t,o]=e.split(":"),a=s.p;switch(n){case"close":return an();case"prev":return fe(a-1);case"next":return fe(a+1);case"go":return fe(+t);case"review":return s.back=a,fe(re(+t));case"return":return fe(s.back);case"room":return Ue();case"vector":R(),s.vector=!s.vector,P();return;case"guess":return s.frozen||(s.guess[t]=["能","不能","存疑"][o]),P();case"unlock":return s.frozen?(s.frozen=!1,s.guess={},s.step[B(O)]=0):Tn.forEach((i,r)=>s.guess[r]??="存疑"),P();case"quiz":return s.quiz[t]=+o,delete s.revealed[t],P();case"reveal":return s.revealed[t]=!0,P(!0);case"jump":return rn(+t);case"step":return rn(ve()+ +t);case"record":return s.done[we[Oe(a)]]=!0,fe(re(2));case"phase":return+t!==s.phase&&xe(),R(),he(+t);case"play":return $n();case"origin":return R(),s.phase&&xe(),he(0);case"set":return qe(t,+o);case"lock":return R(),s.lock=s.lock?null:Mn(),P(!0);case"undo":return R(),te.length&&Object.assign(s,te.pop()),J="",P(!0);case"edit":J=t,P(),v("#num",q)?.select();return;case"commit":{let i=v("#num",q);return!i||!Number.isFinite(i.valueAsNumber)?i?.focus():qe(J,i.valueAsNumber)}case"zoomFigure":{const i=v(".figure-window",pe),r=v("[data-a=zoomFigure]",pe),p=i.classList.toggle("magnified");r.textContent=p?"还原 −":"放大 +",r.setAttribute("aria-pressed",p),i.scrollTo((i.scrollWidth-i.clientWidth)/2,(i.scrollHeight-i.clientHeight)/2);return}case"filter":return We=t,on("q");case"n":case"q":case"g":case"r":case"scan":case"restart":return on(e);case"reset":return ie()===2&&(s.step[B(O)]=0),it();case"fresh":return R(),s=De(),te=[],fe(1),Ue();case"d":document.body.classList.toggle("dark"),ze();return;case"f":return document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled&&!N.classList.contains("focus")?document.documentElement.requestFullscreen().catch(()=>{N.classList.toggle("focus"),ze()}):(N.classList.toggle("focus"),ze())}}let An=0,Ee="";N.addEventListener("click",e=>{if(e.target===pe)return W("close");const n=e.target.closest("[data-a],[data-digit]");if(!(!n||n.disabled||n.closest(".mini"))){if(n.dataset.digit){performance.now()>An&&W("edit:"+n.dataset.digit);return}n.closest("#hud")&&(n.blur(),Ze()),W(n.dataset.a)}}),N.addEventListener("input",e=>{const n=e.target.dataset.slider;if(n){if(n==="phase"){Ee!==n&&xe(),Ee=n,R(),he(+e.target.value);return}qe(n,+e.target.value,Ee===n,!0),Ee=n}}),N.addEventListener("change",()=>Ee="");function Nn(e,n){const t=e.clientX,o=e.clientY;if(n.type==="curve"){const a=new DOMPoint(t,o).matrixTransform(n.mat);he((a.x-91)/375)}else if(n.type==="cylinder"){const a=V(n.phase+(t-n.x)/n.width,0,1);!n.moved&&s.phase!==a&&(xe(),n.moved=!0),he(a)}else if(n.type==="digit"){const a=Math.trunc((n.y-o)/(Ie?12:15));a!==n.v&&(n.moved||(xe(),n.moved=!0),n.v=a,An=performance.now()+420,qe(n.key,n.start+a*n.inc,!0))}}N.addEventListener("pointerdown",e=>{if(F||!e.isPrimary||e.button!==0||e.target.closest(".v-trigger,#hud"))return;const n=e.target.closest("[data-drag],[data-digit]"),t={type:"swipe",id:e.pointerId,x:e.clientX,y:e.clientY};if(n?.dataset.digit)Object.assign(t,{type:"digit",key:n.dataset.digit,start:s[n.dataset.digit],inc:+n.dataset.inc,v:0});else if(n?.dataset.drag)R(),t.type=n.dataset.drag,t.type==="curve"?(xe(),t.mat=v("svg",n).getScreenCTM().inverse(),Nn(e,t)):Object.assign(t,{phase:s.phase,width:n.getBoundingClientRect().width*.68});else if(e.target.closest("button,a,input,summary,#layer"))return;H=t,(t.type==="curve"||t.type==="cylinder")&&N.setPointerCapture(t.id)}),window.addEventListener("pointermove",e=>{if(H&&H.id===e.pointerId)return Nn(e,H);!F&&!U&&e.pointerType==="mouse"&&e.clientY>innerHeight-108&&!e.target.closest("button,input,[data-drag],.cn-steps,.cn-legend")&&Ze()}),window.addEventListener("pointerup",e=>{const n=H;if(!(!n||e.pointerId!==n.id)&&(H=null,n.type==="swipe")){const t=n.x-e.clientX,o=n.y-e.clientY;Math.abs(t)>42&&Math.abs(t)>Math.abs(o)*1.2?W(t>0?"next":"prev"):Math.abs(o)>47&&Math.abs(o)>Math.abs(t)*1.2?W(o>0?"next":"prev"):Math.hypot(t,o)<7&&(Math.abs(e.clientX-innerWidth/2)>innerWidth*.4?W(e.clientX>innerWidth/2?"next":"prev"):Ze())}}),window.addEventListener("pointercancel",()=>H=null);let On=0;N.addEventListener("wheel",e=>{if(F||e.metaKey||e.ctrlKey||e.target.closest("input"))return;const n=e.target.closest("[data-digit]");if(n){e.preventDefault(),qe(n.dataset.digit,s[n.dataset.digit]-Math.sign(e.deltaY)*+n.dataset.inc);return}Math.abs(e.deltaY)>12&&performance.now()-On>610&&(On=performance.now(),W(e.deltaY>0?"next":"prev"))},{passive:!1});function st(e){const n=ie(),t=ve();if(ge[n]!=null&&(e?t>0:t<ge[n]))return rn(t+(e?-1:1));if(n===3&&!e&&(ne||s.phase!==1))return $n();fe(s.p+(e?-1:1))}window.addEventListener("keydown",e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||v(".v-lab[open]"))return;const n=e.key.toLowerCase(),t=e.target;if(n==="escape"){if(F)return an();if(J)return J="",P();N.classList.remove("focus"),ze(),ee.classList.remove("up"),t.blur?.();return}if(t.id==="num"){n==="enter"&&W("commit");return}if(t.matches("input[type=range]")&&["arrowleft","arrowright","arrowup","arrowdown","home","end"].includes(n))return;if(t.dataset.digit&&["arrowup","arrowdown"].includes(n)){e.preventDefault();const{digit:a,inc:i}=t.dataset;qe(a,s[a]+(n==="arrowup"?1:-1)*+i),Q(".digit",q).find(r=>r.dataset.digit===a&&r.dataset.inc===i)?.focus({preventScroll:!0});return}if((n==="enter"||n===" ")&&t.matches("[role=button][data-a]"))return e.preventDefault(),W(t.dataset.a);if(F){n===F?an():["g","q","r","n","d","f"].includes(n)&&W(n);return}if(n===" "&&t.matches("button:focus-visible"))return;if(n===" "){e.preventDefault(),e.repeat||st(e.shiftKey);return}const o={arrowleft:"prev",arrowright:"next",pageup:"prev",pagedown:"next",home:"go:1",end:"go:"+O,g:"g",n:"n",q:"q",r:"r",d:"d",f:"f"}[n];o&&(e.preventDefault(),e.repeat||W(o))}),document.addEventListener("visibilitychange",()=>{N.classList.toggle("paused",document.hidden),document.hidden&&R()}),document.addEventListener("fullscreenchange",()=>{ze(),_e()}),window.addEventListener("resize",_e),_e(),Pn(),P(),Ue(),window.__studio={kind:"ze",get state(){return s},get step(){return ve()},get overlay(){return F},get playing(){return ne},get room(){return!!U},act:W,stop(){ne&&(R(),P())}}})(),(()=>{const Ke=document.createElement("style");Ke.textContent=".backTopic{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--ink);text-decoration:none;font-weight:700;padding:4px 2px}.backTopic:hover{color:var(--signal)}.backTopic:focus-visible{outline:2px solid var(--signal)}.backRoom{position:fixed;z-index:42;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));color:#eeede8;background:#0d0d0d;border:1px solid #64645f;font-size:13px;padding:9px 13px;opacity:.9}.backRoom:hover{color:#ff6840}body:not(:has(#jt-room)) .backRoom{display:none}.credit .backTopic{color:var(--signal)}.narrow .credit .backTopic{font-size:19px;padding-block:0}.focus .backTopic{display:none}",document.head.append(Ke);const S=Z=>{const me=document.createElement("a");return me.href="./",me.className="backTopic "+Z,me.textContent="← 目录",me.setAttribute("aria-label","返回物理化学主题目录"),me};document.body.append(S("backRoom"));const I=()=>{const Z=document.querySelector("#foot .credit");!Z||Z.querySelector(".backTopic")||(Z.firstChild?.nodeType===3&&(Z.firstChild.nodeValue=Z.firstChild.nodeValue.replace(/^物理化学/,"")),Z.prepend(S("")))};I(),new MutationObserver(I).observe(document.querySelector("#foot"),{childList:!0})})(),window.dispatchEvent(new Event("studio-ready"))})();
