import{$ as Qn,$n as Zv,A as ja,An as Om,At as vl,Bn as To,Br as vr,C as Zi$1,Cn as Mm,Cr as na$1,Dn as Mv,Dr as pb,E as bn,En as Mt,Er as op,F as ti,Fn as Q8,Fr as tT,Gn as Ww,Gr as z,Gt as Av,H as G$1,Hn as Vo,Hr as xe$1,Ht as $d,In as Qb,Ir as tv,J as Me,Jn as Xw,Jt as Bm,K as Ka,Kn as Xb,Kr as zv,L as $p,Ln as Ql,M as ma$1,Mn as Pn,Nn as Pr,Nr as rw,Nt as xi$1,On as Nm,Ot as uE,Pn as Q$1,Pr as sD,Pt as yl,Q as Pn$1,Qn as Zl,Qt as Cm,R as BS,Rn as Rd,Rr as vb,Sn as Lr,Sr as mm,Tn as Ms,Tr as ob,Tt as rn,U as Ho$1,Un as W,Ur as xm,Ut as Am,V as FS,Vn as Uv,Vr as wm,Vt as $b,Wn as Wl,Wr as ym,Wt as At,X as Nt,Xn as Yl,Y as NS,Yn as YH,Zt as Ce,_ as Lr$1,_n as K8,_r as ia$1,_t as jt,a as bt$1,an as Fo,ar as bm,at as Xt,bn as Kl,br as ir,bt as ni,c as pa$1,cn as Gm,cr as ee,ct as an,dn as Ho,dr as fe,dt as cb,en as Db,et as Qo,fn as Hs,fr as g,g as Hr,gn as Jl,gr as hr,hn as Jb,hr as hm,i as _a,in as F,ir as az,it as Xo,jn as PI,jr as ql,jt as vt,k as ir$1,kn as Np,kr as q_,kt as vd,l as va,ln as Gt,lr as el,m as Ft,mn as Ir,mr as ge$1,mt as gl,n as nt,nn as Eb,nr as aD,nt as Vh,o as fa,on as G,or as cd,ot as Zn,pn as Ib,pr as gb,pt as ge,q as Ly,qn as Xl,qr as zw,qt as B_,r as Bt,rn as Ee,rr as ay,rt as Vo$1,s as ga,sn as Gl,sr as cz,st as _b,tn as E,tr as _m,tt as Tt,u as ya,ur as et,vn as KH,vr as ie,vt as me$1,w as _r,wr as nb,xn as Lo,xr as j,xt as ny,yn as Kb,yr as ip,yt as ml,z as Bd,zn as Sm,zr as vp}from"./main-6SAE45GU.js";import{t as U}from"./chunk-DJYe3KqP.js";import{n as qe$1,t as Oe}from"./chunk-DTHB--6M.js";import{a as ol,i as fl,r as Ze,t as Cf}from"./chunk-Dwhlajkh.js";import{r as at,t as N}from"./chunk-DNJfWMg_.js";var lt=new E(`MAT_MENU_PANEL`);var Se=(()=>{class n{_isAnchor;_elementRef=g(et);_document=g(j);_focusMonitor=g(ni);_parentMenu=g(lt,{optional:!0});_changeDetectorRef=g(Ho);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new G;_focused=new G;_highlighted=!1;_triggersSubmenu=!1;constructor(){g(B_).load(ml),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let i=0;i<t.length;i++)t[i].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function i(a,o){a&1&&(vp(),Hs(0,`svg`,2),Cm(1,`polygon`,3),Gl())}return Fo({type:n,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(o,r){o&1&&Mm(`click`,function(u){return r._checkDisabled(u)})(`mouseenter`,function(){return r._handleMouseEnter()}),o&2&&(Vo(`role`,r.role)(`tabindex`,r._getTabIndex())(`aria-disabled`,r._getAriaDisabled())(`disabled`,r._getDisabled()),na$1(`mat-mdc-menu-item-highlighted`,r._highlighted)(`mat-mdc-menu-item-submenu-trigger`,r._triggersSubmenu)(`mat-mdc-menu-item-disabled`,r.disabled)(`mat-mdc-menu-item-disabled-interactive`,r.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,cd],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,cd],disableRipple:[2,`disableRipple`,`disableRipple`,cd]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(o,r){o&1&&(Kl(e),Ql(0),Hs(1,`span`,0),Ql(2,1),Gl(),Cm(3,`div`,1),nb(4,i,2,0,`svg`,2)),o&2&&(rw(3),wm(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleTrigger`,r._getHostElement()),rw(),ob(r._triggersSubmenu?4:-1))},dependencies:[Ly],encapsulation:2})})()}return n})();var Fi=new E(`MatMenuContent`);var Pi=new E(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var rt=`_mat-menu-enter`;var $e=`_mat-menu-exit`;var be=(()=>{class n{_elementRef=g(et);_changeDetectorRef=g(Ho);_injector=g(ee);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=Tt();_allItems;_directDescendantItems=new Ms;_classList={};_panelAnimationState=`void`;_animationDone=new G;_isAnimating=ir(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,i=F({},this._classList);t&&t.length&&t.split(` `).forEach(a=>{i[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(a=>{i[a]=!0}),this._elementRef.nativeElement.className=``),this._classList=i}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new xe$1;close=this.closed;panelId=g(Nt).getId(`mat-menu-panel-`);constructor(){let e=g(Pi);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Ka(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(sD(this._directDescendantItems),Pn(e=>zv(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let i=e.toArray(),a=Math.max(0,Math.min(i.length-1,t.activeItemIndex||0));i[a]&&!i[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(sD(this._directDescendantItems),Pn(t=>zv(...t.map(i=>i._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,i=this._keyManager;switch(t){case 27:Me(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&i.setFocusOrigin(`keyboard`),i.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=PI(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let i=this._keyManager;i.setFocusOrigin(e).setFirstItemActive(),!i.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=W(F({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===$e;(t||e===rt)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===rt||e===$e)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone($e),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?rt:$e)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(sD(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`];function t(i,a){if(i&1){let o=pb();Wl(0,`div`,0),Nm(`click`,function(){op(o);let l=gb();return ip(l.closed.emit(`click`))})(`animationstart`,function(l){op(o);let u=gb();return ip(u._onAnimationStart(l.animationName))})(`animationend`,function(l){op(o);let u=gb();return ip(u._onAnimationDone(l.animationName))})(`animationcancel`,function(l){op(o);let u=gb();return ip(u._onAnimationDone(l.animationName))}),Wl(1,`div`,1),Ql(2),ql()()}if(i&2){let o=gb();Xl(o._classList),na$1(`mat-menu-panel-animations-disabled`,o._animationsDisabled)(`mat-menu-panel-exit-animation`,o._panelAnimationState===`void`)(`mat-menu-panel-animating`,o._isAnimating()),Sm(`id`,o.panelId),Vo(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o.ariaLabelledby||null)(`aria-describedby`,o.ariaDescribedby||null)}}return Fo({type:n,selectors:[[`mat-menu`]],contentQueries:function(a,o,r){if(a&1&&Am(r,Fi,5)(r,Se,5)(r,Se,4),a&2){let l;vb(l=Db())&&(o.lazyContent=l.first),vb(l=Db())&&(o._allItems=l),vb(l=Db())&&(o.items=l)}},viewQuery:function(a,o){if(a&1&&xm(hr,5),a&2){let r;vb(r=Db())&&(o.templateRef=r.first)}},hostVars:3,hostBindings:function(a,o){a&2&&Vo(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,cd],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,i=>i==null?null:cd(i)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[Gm([{provide:lt,useExisting:n}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(a,o){a&1&&(Kl(),ym(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return n})();var Ai=new E(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=g(ee);return()=>Qo(n)}});var ye=/* @__PURE__ */ new WeakMap;var Bi=(()=>{class n{_canHaveBackdrop;_element=g(et);_viewContainerRef=g(Ir);_menuItemInstance=g(Se,{optional:!0,self:!0});_dir=g(q_,{optional:!0});_focusMonitor=g(ni);_ngZone=g(Q$1);_injector=g(ee);_scrollStrategy=g(Ai);_changeDetectorRef=g(Ho);_animationsDisabled=Tt();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=z.EMPTY;_menuCloseSubscription=z.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=g(lt,{optional:!0});this._parentMaterialMenu=t instanceof be?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&ye.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let i=ye.get(t);ye.set(t,this),i&&i!==this&&i._closeMenu();let a=this._createOverlay(t),o=a.getConfig(),r=o.positionStrategy;this._setPosition(t,r),this._canHaveBackdrop?o.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:o.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof be&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(aD(t.close)).subscribe(()=>{r.withLockedPosition(!1).reapplyLastPosition(),r.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,i=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),i instanceof be&&this._ownsMenu(i)?(this._pendingRemoval=i._animationDone.pipe(Ee(1)).subscribe(()=>{t.detach(),ye.has(i)||i.lazyContent?.detach()}),i._setIsOpen(!1)):(t.detach(),i?.lazyContent?.detach()),i&&this._ownsMenu(i)&&ye.delete(i),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=rn(this._injector,t),this._overlayRef.keydownEvents().subscribe(i=>{this._menu instanceof be&&this._menu._handleKeydown(i)})}return this._overlayRef}_getOverlayConfig(e){return new ge({positionStrategy:Xo(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(i=>{this._ngZone.run(()=>{let a=i.connectionPair.overlayX===`start`?`after`:`before`,o=i.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(a,o)})})}_setPosition(e,t){let[i,a]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[o,r]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[l,u]=[o,r],[f,b]=[i,a],C=0;if(this._triggersSubmenu()){if(b=i=e.xPosition===`before`?`start`:`end`,a=f=i===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let D=this._parentMaterialMenu.items.first;this._parentInnerPadding=D?D._getHostElement().offsetTop:0}C=o===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=o===`top`?`bottom`:`top`,u=r===`top`?`bottom`:`top`);t.withPositions([{originX:i,originY:l,overlayX:f,overlayY:o,offsetY:C},{originX:a,originY:l,overlayX:b,overlayY:o,offsetY:C},{originX:i,originY:u,overlayX:f,overlayY:r,offsetY:-C},{originX:a,originY:u,overlayX:b,overlayY:r,offsetY:-C}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),i=this._parentMaterialMenu?this._parentMaterialMenu.closed:ie(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Mt(o=>this._menuOpen&&o!==this._menuItemInstance)):ie();return zv(e,i,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new Xt(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return ye.get(e)===this}_triggerIsAriaDisabled(){return cd(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){Xw()};static ɵdir=Lo({type:n})}return n})();var ri=(()=>{class n extends Bi{_cleanupTouchstart;_hoverSubscription=z.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new xe$1;onMenuOpen=this.menuOpened;menuClosed=new xe$1;onMenuClose=this.menuClosed;constructor(){super(!0);let e=g(To);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Zn(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Qn(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,i){t&1&&Mm(`click`,function(o){return i._handleClick(o)})(`mousedown`,function(o){return i._handleMousedown(o)})(`keydown`,function(o){return i._handleKeydown(o)}),t&2&&Vo(`aria-haspopup`,i.menu?`menu`:null)(`aria-expanded`,i.menuOpen)(`aria-controls`,i.menuOpen?i.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[hm]})}return n})();var si=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce({type:n});static ɵinj=ge$1({imports:[gl,an,tv,Vo$1]})}return n})();var Q=new E(`CDK_TABLE`);var Xe=(()=>{class n{template=g(hr);static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`cdkCellDef`,``]]})}return n})();var Ke=(()=>{class n{template=g(hr);static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`cdkHeaderCellDef`,``]]})}return n})();var mi=(()=>{class n{template=g(hr);static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`cdkFooterCellDef`,``]]})}return n})();var re=(()=>{class n{_table=g(Q,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,`-`),this._updateColumnCssClassName())}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`cdkColumnDef`,``]],contentQueries:function(t,i,a){if(t&1&&Am(a,Xe,5)(a,Ke,5)(a,mi,5),t&2){let o;vb(o=Db())&&(i.cell=o.first),vb(o=Db())&&(i.headerCell=o.first),vb(o=Db())&&(i.footerCell=o.first)}},inputs:{name:[0,`cdkColumnDef`,`name`],sticky:[2,`sticky`,`sticky`,cd],stickyEnd:[2,`stickyEnd`,`stickyEnd`,cd]}})}return n})();var qe=class{constructor(s,e){e.nativeElement.classList.add(...s._columnCssClassName)}};var ui=(()=>{class n extends qe{constructor(){super(g(re),g(et))}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[`cdk-header-cell`],[`th`,`cdk-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`cdk-header-cell`],features:[hm]})}return n})();var hi=(()=>{class n extends qe{constructor(){let e=g(re),t=g(et);super(e,t);let i=e._table?._getCellRole();i&&t.nativeElement.setAttribute(`role`,i)}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[`cdk-cell`],[`td`,`cdk-cell`,``]],hostAttrs:[1,`cdk-cell`],features:[hm]})}return n})();var ct=(()=>{class n{template=g(hr);_differs=g(ay);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof ke?e.headerCell.template:this instanceof mt?e.footerCell.template:e.cell.template}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,features:[el]})}return n})();var ke=(()=>{class n extends ct{_table=g(Q,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`cdkHeaderRowDef`,``]],inputs:{columns:[0,`cdkHeaderRowDef`,`columns`],sticky:[2,`cdkHeaderRowDefSticky`,`sticky`,cd]},features:[hm,el]})}return n})();var mt=(()=>{class n extends ct{_table=g(Q,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`cdkFooterRowDef`,``]],inputs:{columns:[0,`cdkFooterRowDef`,`columns`],sticky:[2,`cdkFooterRowDefSticky`,`sticky`,cd]},features:[hm,el]})}return n})();var Ge=(()=>{class n extends ct{_table=g(Q,{optional:!0});when;static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`cdkRowDef`,``]],inputs:{columns:[0,`cdkRowDefColumns`,`columns`],when:[0,`cdkRowDefWhen`,`when`]},features:[hm]})}return n})();var me=(()=>{class n{_viewContainer=g(Ir);cells;context;static mostRecentCellOutlet=null;constructor(){n.mostRecentCellOutlet=this}ngOnDestroy(){n.mostRecentCellOutlet===this&&(n.mostRecentCellOutlet=null)}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`cdkCellOutlet`,``]]})}return n})();var ut=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Fo({type:n,selectors:[[`cdk-header-row`],[`tr`,`cdk-header-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-header-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&_m(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var ht=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=Fo({type:n,selectors:[[`cdk-row`],[`tr`,`cdk-row`,``]],hostAttrs:[`role`,`row`,1,`cdk-row`],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&_m(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var pi=(()=>{class n{templateRef=g(hr);_contentClassNames=[`cdk-no-data-row`,`cdk-row`];_cellClassNames=[`cdk-cell`,`cdk-no-data-cell`];_cellSelector=`td, cdk-cell, [cdk-cell], .cdk-cell`;static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[`ng-template`,`cdkNoDataRow`,``]]})}return n})();var li=[`top`,`bottom`,`left`,`right`];var dt=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=/* @__PURE__ */ new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(s=>this._updateCachedSizes(s)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(s,e,t=!0,i=!0,a,o,r){this._isNativeHtmlTable=s,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=i,this.direction=a,this._positionListener=o,this._tableInjector=r,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(s,e){(e.includes(`left`)||e.includes(`right`))&&this._removeFromStickyColumnReplayQueue(s);let t=[];for(let i of s)i.nodeType===i.ELEMENT_NODE&&t.push(i,...Array.from(i.children));PI({write:()=>{for(let i of t)this._removeStickyStyle(i,e)}},{injector:this._tableInjector})}updateStickyColumns(s,e,t,i=!0,a=!0){if(!s.length||!this._isBrowser||!(e.some(W=>W)||t.some(W=>W))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let o=s[0],r=o.children.length,l=this.direction===`rtl`,u=l?`right`:`left`,f=l?`left`:`right`,b=e.lastIndexOf(!0),C=t.indexOf(!0),D,Ct,vt;a&&this._updateStickyColumnReplayQueue({rows:[...s],stickyStartStates:[...e],stickyEndStates:[...t]}),PI({earlyRead:()=>{D=this._getCellWidths(o,i),Ct=this._getStickyStartColumnPositions(D,e),vt=this._getStickyEndColumnPositions(D,t)},write:()=>{for(let W of s)for(let L=0;L<r;L++){let Dt=W.children[L];e[L]&&this._addStickyStyle(Dt,u,Ct[L],L===b),t[L]&&this._addStickyStyle(Dt,f,vt[L],L===C)}this._positionListener&&D.some(W=>!!W)&&(this._positionListener.stickyColumnsUpdated({sizes:b===-1?[]:D.slice(0,b+1).map((W,L)=>e[L]?W:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:C===-1?[]:D.slice(C).map((W,L)=>t[L+C]?W:null).reverse()}))}},{injector:this._tableInjector})}stickRows(s,e,t){if(!this._isBrowser)return;let i=t===`bottom`?s.slice().reverse():s,a=t===`bottom`?e.slice().reverse():e,o=[],r=[],l=[];PI({earlyRead:()=>{for(let u=0,f=0;u<i.length;u++){if(!a[u])continue;o[u]=f;let b=i[u];l[u]=this._isNativeHtmlTable?Array.from(b.children):[b];let C=this._retrieveElementSize(b).height;f+=C,r[u]=C}},write:()=>{let u=a.lastIndexOf(!0);for(let f=0;f<i.length;f++){if(!a[f])continue;let b=o[f],C=f===u;for(let D of l[f])this._addStickyStyle(D,t,b,C)}t===`top`?this._positionListener?.stickyHeaderRowsUpdated({sizes:r,offsets:o,elements:l}):this._positionListener?.stickyFooterRowsUpdated({sizes:r,offsets:o,elements:l})}},{injector:this._tableInjector})}updateStickyFooterContainer(s,e){this._isNativeHtmlTable&&PI({write:()=>{let t=s.querySelector(`tfoot`);t&&(e.some(i=>!i)?this._removeStickyStyle(t,[`bottom`]):this._addStickyStyle(t,`bottom`,0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(s,e){if(!s.classList.contains(this._stickCellCss))return;for(let i of e)s.style[i]=``,s.classList.remove(this._borderCellCss[i]);li.some(i=>e.indexOf(i)===-1&&s.style[i])?s.style.zIndex=this._getCalculatedZIndex(s):(s.style.zIndex=``,this._needsPositionStickyOnElement&&(s.style.position=``),s.classList.remove(this._stickCellCss))}_addStickyStyle(s,e,t,i){s.classList.add(this._stickCellCss),i&&s.classList.add(this._borderCellCss[e]),s.style[e]=`${t}px`,s.style.zIndex=this._getCalculatedZIndex(s),this._needsPositionStickyOnElement&&(s.style.cssText+=`position: -webkit-sticky; position: sticky; `)}_getCalculatedZIndex(s){let e={top:100,bottom:10,left:1,right:1},t=0;for(let i of li)s.style[i]&&(t+=e[i]);return t?`${t}`:``}_getCellWidths(s,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],i=s.children;for(let a=0;a<i.length;a++){let o=i[a];t.push(this._retrieveElementSize(o).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(s,e){let t=[],i=0;for(let a=0;a<s.length;a++)e[a]&&(t[a]=i,i+=s[a]);return t}_getStickyEndColumnPositions(s,e){let t=[],i=0;for(let a=s.length;a>0;a--)e[a]&&(t[a]=i,i+=s[a]);return t}_retrieveElementSize(s){let e=this._elemSizeCache.get(s);if(e)return e;let t=s.getBoundingClientRect(),i={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(s,i),this._resizeObserver.observe(s,{box:`border-box`})),i}_updateStickyColumnReplayQueue(s){this._removeFromStickyColumnReplayQueue(s.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(s)}_removeFromStickyColumnReplayQueue(s){let e=new Set(s);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(i=>!e.has(i));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(s){let e=!1;for(let t of s){let i=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};i.width!==this._elemSizeCache.get(t.target)?.width&&zi(t.target)&&(e=!0),this._elemSizeCache.set(t.target,i)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function zi(n){return[`cdk-cell`,`cdk-header-cell`,`cdk-footer-cell`].some(s=>n.classList.contains(s))}function di(n){return Error(`Could not find column with id "${n}".`)}var xe=new E(`STICKY_POSITIONING_LISTENER`);var pt=(()=>{class n{viewContainer=g(Ir);elementRef=g(et);constructor(){let e=g(Q);e._rowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`rowOutlet`,``]]})}return n})();var ft=(()=>{class n{viewContainer=g(Ir);elementRef=g(et);constructor(){let e=g(Q);e._headerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`headerRowOutlet`,``]]})}return n})();var gt=(()=>{class n{viewContainer=g(Ir);elementRef=g(et);constructor(){let e=g(Q);e._footerRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`footerRowOutlet`,``]]})}return n})();var _t=(()=>{class n{viewContainer=g(Ir);elementRef=g(et);constructor(){let e=g(Q);e._noDataRowOutlet=this,e._outletAssigned()}static ɵfac=function(t){return new(t||n)};static ɵdir=Lo({type:n,selectors:[[``,`noDataRowOutlet`,``]]})}return n})();var yt=(()=>{class n{_differs=g(ay);_changeDetectorRef=g(Ho);_elementRef=g(et);_dir=g(q_,{optional:!0});_platform=g(G$1);_viewRepeater;_viewportRuler=g(Pn$1);_injector=g(ee);_virtualScrollViewport=g(uE,{optional:!0,host:!0});_positionListener=g(xe,{optional:!0})||g(xe,{optional:!0,skipSelf:!0});_document=g(j);_data;_renderedRange;_onDestroy=new G;_renderRows;_renderChangeSubscription=null;_columnDefsByName=/* @__PURE__ */ new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=/* @__PURE__ */ new Set;_customRowDefs=/* @__PURE__ */ new Set;_customHeaderRowDefs=/* @__PURE__ */ new Set;_customFooterRowDefs=/* @__PURE__ */ new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=/* @__PURE__ */ new Map;_rowDefsByView=/* @__PURE__ */ new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass=`cdk-table-sticky`;needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new G;_footerRowStickyUpdates=new G;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute(`role`);return e===`grid`||e===`treegrid`?`gridcell`:`cell`}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new G;_dataStream=new G;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new xe$1;viewChange=new Lr({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){g(new ia$1(`role`),{optional:!0})||this._elementRef.nativeElement.setAttribute(`role`,`table`),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName===`TABLE`,this._dataDiffer=this._differs.find([]).create((t,i)=>this.trackBy?this.trackBy(i.dataIndex,i.data):i)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(aD(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new Bd:new bt$1,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),BS(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(i,a,o)=>this._getEmbeddedViewArgs(i.item,o),i=>i.item.data,i=>{if(i.operation===xi$1.INSERTED&&i.context){this._renderCellTemplateForItem(i.record.item.rowDef,i.context);let a=t.get(i.record.currentIndex);this._rowDefsByView.set(a,i.record.item.rowDef)}}),e.forEachIdentityChange(i=>{let a=i.currentIndex,o=t.get(a);if(this._rowDefsByView.get(o)!==i.item.rowDef){t.remove(a);let r=this._renderRow(this._rowOutlet,i.item.rowDef,a,{$implicit:i.item.data});this._rowDefsByView.set(r,i.item.rowDef)}else o.context.$implicit=i.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let i=ci(this._headerRowOutlet,`thead`);i&&(i.style.display=e.length?``:`none`)}let t=this._headerRowDefs.map(i=>i.sticky);this._stickyStyler.clearStickyPositioning(e,[`top`]),this._stickyStyler.stickRows(e,t,`top`),this._headerRowDefs.forEach(i=>i.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let i=ci(this._footerRowOutlet,`tfoot`);i&&(i.style.display=e.length?``:`none`)}let t=this._footerRowDefs.map(i=>i.sticky);this._stickyStyler.clearStickyPositioning(e,[`bottom`]),this._stickyStyler.stickRows(e,t,`bottom`),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(i=>i.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),i=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...i],[`left`,`right`]),this._stickyColumnStylesNeedReset=!1),e.forEach((a,o)=>{this._addStickyColumnStyles([a],this._headerRowDefs[o])}),this._rowDefs.forEach(a=>{let o=[];for(let r=0;r<t.length;r++)this._renderRows[r].rowDef===a&&o.push(t[r]);this._addStickyColumnStyles(o,a)}),i.forEach((a,o)=>{this._addStickyColumnStyles([a],this._footerRowDefs[o])}),Array.from(this._columnDefsByName.values()).forEach(a=>a.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),i=this._cachedRenderRowsMap;this._cachedRenderRowsMap=/* @__PURE__ */ new Map;for(let a=this._renderedRange.start;a<t;a++){let o=this._data[a],r=this._getRenderRowsForData(o,a,i.get(o));this._cachedRenderRowsMap.has(o)||this._cachedRenderRowsMap.set(o,/* @__PURE__ */ new WeakMap);for(let l=0;l<r.length;l++){let u=r[l],f=this._cachedRenderRowsMap.get(u.data);f.has(u.rowDef)?f.get(u.rowDef).push(u):f.set(u.rowDef,[u]),e.push(u)}}return e}_getRenderRowsForData(e,t,i){return this._getRowDefs(e,t).map(o=>{let r=i&&i.has(o)?i.get(o):[];if(r.length){let l=r.shift();return l.dataIndex=t,l}else return{data:e,rowDef:o,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),Qe(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=Qe(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=Qe(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=Qe(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(o,r)=>{let l=!!r.getColumnsDiff();return o||l},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let i=this._headerRowDefs.reduce(e,!1);i&&this._forceRenderHeaderRows();let a=this._footerRowDefs.reduce(e,!1);return a&&this._forceRenderFooterRows(),t||i||a}_switchDataSource(e){this._data=[],BS(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;BS(this.dataSource)?e=this.dataSource.connect(this):At(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=ie(this.dataSource)),this._renderChangeSubscription=Uv([e,this.viewChange]).pipe(aD(this._onDestroy)).subscribe(([t,i])=>{this._data=t||[],this._renderedRange=i,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let i=Array.from(t?.columns||[]).map(r=>{let l=this._columnDefsByName.get(r);if(!l)throw di(r);return l}),a=i.map(r=>r.sticky),o=i.map(r=>r.stickyEnd);this._stickyStyler.updateStickyColumns(e,a,o,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let i=0;i<e.viewContainer.length;i++){let a=e.viewContainer.get(i);t.push(a.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let i=[];if(this.multiTemplateDataRows)i=this._rowDefs.filter(a=>!a.when||a.when(t,e));else{let a=this._rowDefs.find(o=>o.when&&o.when(t,e))||this._defaultRowDef;a&&i.push(a)}return i.length,i}_getEmbeddedViewArgs(e,t){let i=e.rowDef,a={$implicit:e.data};return{templateRef:i.template,context:a,index:t}}_renderRow(e,t,i,a={}){let o=e.viewContainer.createEmbeddedView(t.template,a,i);return this._renderCellTemplateForItem(t,a),o}_renderCellTemplateForItem(e,t){for(let i of this._getCellTemplates(e))me.mostRecentCellOutlet&&me.mostRecentCellOutlet._viewContainer.createEmbeddedView(i,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,i=e.length;t<i;t++){let o=e.get(t).context;o.count=i,o.first=t===0,o.last=t===i-1,o.even=t%2===0,o.odd=!o.even,this.multiTemplateDataRows?(o.dataIndex=this._renderRows[t].dataIndex,o.renderIndex=t):o.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let i=this._columnDefsByName.get(t);if(!i)throw di(t);return e.extractCellTemplate(i)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,i)=>t||i.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:`ltr`,t=this._injector;this._stickyStyler=new dt(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:ie()).pipe(aD(this._onDestroy)).subscribe(i=>{this._stickyStyler.direction=i,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<`u`?Av:Mv;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(Zv(0,t),aD(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(i,a)=>this._measureRangeSize(i,a)}),Uv([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(aD(this._onDestroy)).subscribe(([i,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let r=a.elements[o];if(r){let l=a.offsets[o],u=i!==0?Math.max(i-l,l):-l;for(let f of r)f.style.top=`${-u}px`}}}),Uv([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(aD(this._onDestroy)).subscribe(([i,a])=>{if(!(!a.sizes||!a.offsets||!a.elements))for(let o=0;o<a.elements.length;o++){let r=a.elements[o];if(r)for(let l of r)l.style.bottom=`${i+a.offsets[o]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let i=this._noDataRowOutlet.viewContainer;if(t){let a=i.createEmbeddedView(e.templateRef),o=a.rootNodes[0];if(a.rootNodes.length===1&&o?.nodeType===this._document.ELEMENT_NODE){o.setAttribute(`role`,`row`),o.classList.add(...e._contentClassNames);let r=o.querySelectorAll(e._cellSelector);for(let l=0;l<r.length;l++)r[l].classList.add(...e._cellClassNames)}}else i.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!==`vertical`)return 0;let i=this.viewChange.value,a=this._rowOutlet.viewContainer;e.start<i.start||(e.end,i.end);let o=e.start-i.start,r=e.end-e.start,l,u;for(let C=0;C<r;C++){let D=a.get(C+o);if(D&&D.rootNodes.length){l=u=D.rootNodes[0];break}}for(let C=r-1;C>-1;C--){let D=a.get(C+o);if(D&&D.rootNodes.length){u=D.rootNodes[D.rootNodes.length-1];break}}let f=l?.getBoundingClientRect?.(),b=u?.getBoundingClientRect?.();return f&&b?b.bottom-f.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function i(r,l){r&1&&Ql(0,2)}function a(r,l){r&1&&(Hs(0,`thead`,0),_m(1,1),Gl(),Hs(2,`tbody`,0),_m(3,2)(4,3),Gl(),Hs(5,`tfoot`,0),_m(6,4),Gl())}function o(r,l){r&1&&_m(0,1)(1,2)(2,3)(3,4)}return Fo({type:n,selectors:[[`cdk-table`],[`table`,`cdk-table`,``]],contentQueries:function(l,u,f){if(l&1&&Am(f,pi,5)(f,re,5)(f,Ge,5)(f,ke,5)(f,mt,5),l&2){let b;vb(b=Db())&&(u._noDataRow=b.first),vb(b=Db())&&(u._contentColumnDefs=b),vb(b=Db())&&(u._contentRowDefs=b),vb(b=Db())&&(u._contentHeaderRowDefs=b),vb(b=Db())&&(u._contentFooterRowDefs=b)}},hostAttrs:[1,`cdk-table`],hostVars:2,hostBindings:function(l,u){l&2&&na$1(`cdk-table-fixed-layout`,u.fixedLayout)},inputs:{trackBy:`trackBy`,dataSource:`dataSource`,multiTemplateDataRows:[2,`multiTemplateDataRows`,`multiTemplateDataRows`,cd],fixedLayout:[2,`fixedLayout`,`fixedLayout`,cd],recycleRows:[2,`recycleRows`,`recycleRows`,cd]},outputs:{contentChanged:`contentChanged`},exportAs:[`cdkTable`],features:[Gm([{provide:Q,useExisting:n},{provide:xe,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(l,u){l&1&&(Kl(e),Ql(0),Ql(1,1),nb(2,i,1,0),nb(3,a,7,0)(4,o,4,0)),l&2&&(rw(2),ob(u._isServer?2:-1),rw(),ob(u._isNativeHtmlTable?3:4))},dependencies:[ft,pt,_t,gt],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return n})();function Qe(n,s){return n.concat(Array.from(s))}function ci(n,s){let e=s.toUpperCase(),t=n.viewContainer.element.nativeElement;for(;t;){let i=t.nodeType===1?t.nodeName:null;if(i===e)return t;if(i===`TABLE`)break;t=t.parentNode}return null}var fi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce({type:n});static ɵinj=ge$1({imports:[Ho$1]})}return n})();var gi=new E(`MAT_SORT_DEFAULT_OPTIONS`);var bt=(()=>{class n{_defaultOptions;_initializedStream=new Pr(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new G;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new xe$1;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let t=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,i=ji(e.start||this.start,t),a=i.indexOf(this.direction)+1;return a>=i.length&&(a=0),i[a]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(t){return new(t||n)(Gt(gi,8))};static ɵdir=Lo({type:n,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,cd],disabled:[2,`matSortDisabled`,`disabled`,cd]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[el]})}return n})();function ji(n,s){let e=[`asc`,`desc`];return n==`desc`&&e.reverse(),s||e.push(``),e}var _i=(()=>{class n{_sort=g(bt,{optional:!0});_columnDef=g(re,{optional:!0});_changeDetectorRef=g(Ho);_focusMonitor=g(ni);_elementRef=g(et);_ariaDescriber=g(ny,{optional:!0});_renderChanges;_animationsDisabled=Tt();_recentlyCleared=ir(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){g(B_).load(ml);let e=g(gi,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=zv(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),t=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?t:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],t=[`*`,`[matSortHeaderIcon]`];function i(o,r){o&1&&(vp(),Wl(0,`svg`,3),bm(1,`path`,4),ql())}function a(o,r){o&1&&(Wl(0,`div`,2),Ql(1,1,null,i,2,0),ql())}return Fo({type:n,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(r,l){r&1&&Mm(`click`,function(){return l._toggleOnInteraction()})(`keydown`,function(f){return l._handleKeydown(f)})(`mouseleave`,function(){return l._recentlyCleared.set(null)}),r&2&&(Vo(`aria-sort`,l._getAriaSortAttribute()),na$1(`mat-sort-header-disabled`,l._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,cd],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,cd]},exportAs:[`matSortHeader`],ngContentSelectors:t,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(r,l){r&1&&(Kl(e),Wl(0,`div`,0)(1,`div`,1),Ql(2),ql(),nb(3,a,3,0,`div`,2),ql()),r&2&&(na$1(`mat-sort-header-sorted`,l._isSorted())(`mat-sort-header-position-before`,l.arrowPosition===`before`)(`mat-sort-header-descending`,l._sort.direction===`desc`)(`mat-sort-header-ascending`,l._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,l._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,l._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,l._animationsDisabled),Vo(`tabindex`,l._isDisabled()?null:0)(`role`,l._isDisabled()?null:`button`),rw(3),ob(l._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return n})();var yi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce({type:n});static ɵinj=ge$1({imports:[tv]})}return n})();var bi=(()=>{class n extends yt{stickyCssClass=`mat-mdc-table-sticky`;needsPositionStickyOnElement=!1;static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵcmp=(function(){let e=[[[`caption`]],[[`colgroup`],[`col`]],`*`],t=[`caption`,`colgroup, col`,`*`];function i(r,l){r&1&&Ql(0,2)}function a(r,l){r&1&&(Hs(0,`thead`,0),_m(1,1),Gl(),Hs(2,`tbody`,2),_m(3,3)(4,4),Gl(),Hs(5,`tfoot`,0),_m(6,5),Gl())}function o(r,l){r&1&&_m(0,1)(1,3)(2,4)(3,5)}return Fo({type:n,selectors:[[`mat-table`],[`table`,`mat-table`,``]],hostAttrs:[1,`mat-mdc-table`,`mdc-data-table__table`],hostVars:2,hostBindings:function(l,u){l&2&&na$1(`mat-table-fixed-layout`,u.fixedLayout)},exportAs:[`matTable`],features:[Gm([{provide:yt,useExisting:n},{provide:Q,useExisting:n},{provide:xe,useValue:null}]),hm],ngContentSelectors:t,decls:5,vars:2,consts:[[`role`,`rowgroup`],[`headerRowOutlet`,``],[`role`,`rowgroup`,1,`mdc-data-table__content`],[`rowOutlet`,``],[`noDataRowOutlet`,``],[`footerRowOutlet`,``]],template:function(l,u){l&1&&(Kl(e),Ql(0),Ql(1,1),nb(2,i,1,0),nb(3,a,7,0)(4,o,4,0)),l&2&&(rw(2),ob(u._isServer?2:-1),rw(),ob(u._isNativeHtmlTable?3:4))},dependencies:[ft,pt,_t,gt],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var wi=(()=>{class n extends Xe{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`matCellDef`,``]],features:[Gm([{provide:Xe,useExisting:n}]),hm]})}return n})();var Ci=(()=>{class n extends Ke{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`matHeaderCellDef`,``]],features:[Gm([{provide:Ke,useExisting:n}]),hm]})}return n})();var vi=(()=>{class n extends re{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`matColumnDef`,``]],inputs:{name:[0,`matColumnDef`,`name`]},features:[Gm([{provide:re,useExisting:n}]),hm]})}return n})();var Di=(()=>{class n extends ui{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[`mat-header-cell`],[`th`,`mat-header-cell`,``]],hostAttrs:[`role`,`columnheader`,1,`mat-mdc-header-cell`,`mdc-data-table__header-cell`],features:[hm]})}return n})();var Mi=(()=>{class n extends hi{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[`mat-cell`],[`td`,`mat-cell`,``]],hostAttrs:[1,`mat-mdc-cell`,`mdc-data-table__cell`],features:[hm]})}return n})();var Si=(()=>{class n extends ke{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`matHeaderRowDef`,``]],inputs:{columns:[0,`matHeaderRowDef`,`columns`],sticky:[2,`matHeaderRowDefSticky`,`sticky`,cd]},features:[Gm([{provide:ke,useExisting:n}]),hm]})}return n})();var Ri=(()=>{class n extends Ge{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵdir=Lo({type:n,selectors:[[``,`matRowDef`,``]],inputs:{columns:[0,`matRowDefColumns`,`columns`],when:[0,`matRowDefWhen`,`when`]},features:[Gm([{provide:Ge,useExisting:n}]),hm]})}return n})();var xi=(()=>{class n extends ut{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵcmp=Fo({type:n,selectors:[[`mat-header-row`],[`tr`,`mat-header-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-header-row`,`mdc-data-table__header-row`],exportAs:[`matHeaderRow`],features:[Gm([{provide:ut,useExisting:n}]),hm],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&_m(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var ki=(()=>{class n extends ht{static ɵfac=(()=>{let e;return function(i){return(e||(e=vr(n)))(i||n)}})();static ɵcmp=Fo({type:n,selectors:[[`mat-row`],[`tr`,`mat-row`,``]],hostAttrs:[`role`,`row`,1,`mat-mdc-row`,`mdc-data-table__row`],exportAs:[`matRow`],features:[Gm([{provide:ht,useExisting:n}]),hm],decls:1,vars:0,consts:[[`cdkCellOutlet`,``]],template:function(t,i){t&1&&_m(0,0)},dependencies:[me],encapsulation:2,changeDetection:1})}return n})();var Ti=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Ce({type:n});static ɵinj=ge$1({imports:[fi,tv]})}return n})();var Yi=[`*`];var Ii=(()=>{class n{constructor(){this.userCollection=g(N),this.translate=g(Rd),this.id=YH.required(),this.destroyRef=g(fe),this.dataSource=new Ze(fl),Np(()=>{this.userCollection.getByKey(this.id()).pipe($d(500),_b(this.destroyRef)).subscribe({next:e=>{this.dataSource.setData(e)},error:()=>{let e=this.translate.instant(`error.unexpected-exception`);this.dataSource.setError(e)}})},{allowSignalWrites:!0})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Fo({type:n,selectors:[[`app-post-list-detail`]],inputs:{id:[1,`id`]},ngContentSelectors:Yi,decls:8,vars:10,consts:[[1,`mb-2`,`font-bold`],[1,`my-2`,`font-bold`],[3,`user`,`isLoading`]],template:function(t,i){t&1&&(Kl(),Hs(0,`div`,0),$b(1),Jb(2,`translate`),Gl(),Ql(3),Hs(4,`div`,1),$b(5),Jb(6,`translate`),Gl(),Cm(7,`app-user-info`,2)),t&2&&(rw(),Bm(tT(2,6,`post-detail.about-post`)),rw(3),na$1(`blur-sm`,i.dataSource.state()===`loading`),rw(),Jl(` `,tT(6,8,`post-detail.about-author`),`
`),rw(2),wm(`user`,i.dataSource.data())(`isLoading`,i.dataSource.state()===`loading`))},dependencies:[U,cz,az],encapsulation:2})}}return n})();var wt=n=>[n];var $i=()=>[`expandedDetail`];var Qi=(n,s)=>[n,s];function qi(n,s){if(n&1){let e=pb();Hs(0,`button`,27),Jb(1,`translate`),Jb(2,`translate`),Mm(`click`,function(){op(e);let i=gb();return ip(i.onQueryRemove())}),Hs(3,`mat-icon`),$b(4,`close`),Gl()()}n&2&&(wm(`matTooltip`,tT(1,2,`uni.clear`)),Vo(`aria-label`,tT(2,4,`uni.clear`)))}function Xi(n,s){n&1&&(Hs(0,`th`,28),$b(1),Jb(2,`translate`),Gl()),n&2&&(rw(),Bm(tT(2,1,`table.posts.id.title`)))}function Ki(n,s){if(n&1&&(Hs(0,`td`,29),$b(1),Gl()),n&2){let e=s.$implicit;rw(),Jl(` `,`#`+e.id,` `)}}function Gi(n,s){n&1&&(Hs(0,`th`,28),$b(1),Jb(2,`translate`),Gl()),n&2&&(rw(),Jl(` `,tT(2,1,`table.posts.user-id.title`),` `))}function Zi(n,s){if(n&1&&(Hs(0,`td`,29),$b(1),Gl()),n&2){let e=s.$implicit;rw(),Bm(`#`+e.userId)}}function Ji(n,s){n&1&&(Hs(0,`th`,28),$b(1),Jb(2,`translate`),Gl()),n&2&&(rw(),Bm(tT(2,1,`table.posts.title.title`)))}function ea(n,s){if(n&1&&(Hs(0,`td`,30),$b(1),Gl()),n&2){let e=s.$implicit;rw(),Bm(e.title)}}function ta(n,s){n&1&&(Hs(0,`th`,28),$b(1),Jb(2,`translate`),Gl()),n&2&&(rw(),Bm(tT(2,1,`table.posts.body.title`)))}function na(n,s){if(n&1&&(Hs(0,`td`,29),$b(1),Gl()),n&2){let e=s.$implicit;rw(),Bm(e.body)}}function ia(n,s){n&1&&(Hs(0,`th`,31),$b(1,`\xA0`),Gl())}function aa(n,s){if(n&1){let e=pb();Hs(0,`td`,29)(1,`button`,32),Jb(2,`translate`),Hs(3,`mat-icon`),$b(4,`more_vert`),Gl()(),Hs(5,`mat-menu`,null,0)(7,`a`,33),Jb(8,`localize`),Hs(9,`mat-icon`),$b(10,`info`),Gl(),Hs(11,`span`),$b(12),Jb(13,`translate`),Gl()(),Hs(14,`a`,33),Jb(15,`localize`),Hs(16,`mat-icon`),$b(17,`edit`),Gl(),Hs(18,`span`),$b(19),Jb(20,`translate`),Gl()(),Hs(21,`button`,34),Mm(`deleted`,function(){let i=op(e).$implicit,a=gb();return ip(a.onDeleted(i.id))}),Hs(22,`mat-icon`),$b(23,`delete`),Gl(),Hs(24,`span`),$b(25),Jb(26,`translate`),Gl()()()()}if(n&2){let e=s.$implicit,t=Ib(6),i=gb();rw(),wm(`matMenuTriggerFor`,t),Vo(`aria-label`,tT(2,8,`uni.aria-label.show-actions`)),rw(6),wm(`routerLink`,Xb(20,Qi,tT(8,10,`/`),e.id)),rw(5),Bm(tT(13,12,`uni.detail`)),rw(2),wm(`routerLink`,Qb(23,wt,tT(15,14,`/`+e.id+`/`+i.ROUTE_DEFINITION.POSTS.EDIT))),rw(5),Bm(tT(20,16,`uni.edit`)),rw(2),wm(`appPostDelete`,e.id),rw(4),Bm(tT(26,18,`uni.delete`))}}function oa(n,s){n&1&&(Hs(0,`th`,31),Jb(1,`translate`),$b(2,`\xA0`),Gl()),n&2&&Vo(`aria-label`,tT(1,1,`uni.aria-label.row-actions`))}function ra(n,s){n&1&&(Hs(0,`mat-icon`),$b(1,`keyboard_arrow_up`),Gl())}function sa(n,s){n&1&&(Hs(0,`mat-icon`),$b(1,`keyboard_arrow_down`),Gl())}function la(n,s){if(n&1){let e=pb();Hs(0,`td`,29)(1,`button`,35),Jb(2,`translate`),Mm(`click`,function(i){let a=op(e).$implicit,o=gb();return ip(o.onExpand(i,a))}),nb(3,ra,2,0,`mat-icon`)(4,sa,2,0,`mat-icon`),Gl()()}if(n&2){let e=s.$implicit,t=gb();rw(),Vo(`aria-label`,tT(2,2,`uni.aria-label.expand-row`)),rw(2),ob(t.expandedElement===e?3:4)}}function da(n,s){if(n&1&&(Hs(0,`div`)(1,`app-post-list-detail`,37)(2,`table`)(3,`colgroup`),Cm(4,`col`,8)(5,`col`),Gl(),Hs(6,`tbody`)(7,`tr`,38)(8,`td`,39),$b(9),Jb(10,`translate`),Gl(),Hs(11,`td`),$b(12),Gl()(),Hs(13,`tr`,38)(14,`td`,39),$b(15),Jb(16,`translate`),Gl(),Hs(17,`td`),$b(18),Gl()(),Hs(19,`tr`,38)(20,`td`,39),$b(21),Jb(22,`translate`),Gl(),Hs(23,`td`),$b(24),Gl()(),Hs(25,`tr`,38)(26,`td`,39),$b(27),Jb(28,`translate`),Gl(),Hs(29,`td`),$b(30),Gl()()()()()()),n&2){let e=gb().$implicit,t=gb();na$1(`my-2`,e===t.expandedElement),rw(),wm(`id`,e.userId),rw(8),Bm(tT(10,11,`table.posts.id.title`)),rw(3),Bm(`#`+e.id),rw(3),Bm(tT(16,13,`table.posts.user-id.title`)),rw(3),Bm(`#`+e.userId),rw(3),Bm(tT(22,15,`table.posts.title.title`)),rw(3),Bm(e.title),rw(3),Bm(tT(28,17,`table.posts.body.title`)),rw(3),Bm(e.body)}}function ca(n,s){if(n&1&&(Hs(0,`td`,29)(1,`div`),nb(2,da,31,19,`div`,36),Gl()()),n&2){let e=s.$implicit,t=gb();Vo(`colspan`,t.displayedColumnsExpanded.length),rw(),wm(`@detailExpand`,e===t.expandedElement?`expanded`:`collapsed`),rw(),ob(t.expandedElement===e?2:-1)}}function ma(n,s){n&1&&Cm(0,`tr`,40)}function ua(n,s){n&1&&Cm(0,`tr`,41)}function ha(n,s){n&1&&Cm(0,`tr`,42)}function pa(n,s){n&1&&(Hs(0,`div`,43)(1,`a`,44),Jb(2,`localize`),$b(3),Jb(4,`translate`),Gl()()),n&2&&(rw(),wm(`routerLink`,Qb(6,wt,tT(2,2,`/`))),rw(2),Bm(tT(4,4,`breadcrumbs.app.posts`)))}var Qr=(()=>{class n{constructor(){this.postCollection=g(at),this.cdr=g(Ho),this.breadcrumbsPortalService=g(FS),this.router=g(vt),this.store=g(jt),this.portalContent=KH.required(cb),this.ROUTE_DEFINITION=nt,this.displayedColumns=[`id`,`title`,`actions`],this.displayedColumnsExpanded=[...this.displayedColumns,`expand`],this.pageSizeOptions=[5,10,25,100],this.data=ir([]),this.totalCount=ir(0),this.query=ir(``),this.pageSize=ir(5),this.pageIndex=ir(1),this.sortBy=ir(`id`),this.sortDirection=ir(`asc`),this.expandedElement=null,this.destroyRef=g(fe),Np(()=>{this.postCollection.getAndCountWithQuery({_limit:this.pageSize(),_page:this.pageIndex(),_sort:this.sortBy(),_order:this.sortDirection(),title_like:this.query()}).pipe(_b(this.destroyRef)).subscribe(e=>{this.data.set(e.items),this.totalCount.set(e.totalCount)})})}ngOnDestroy(){this.portalContent()?.detach()}ngOnInit(){this.breadcrumbsPortalService.setPortal(this.portalContent()),this.store.select(Cf).pipe($d(1e3),_b(this.destroyRef)).subscribe(({query:e,pageIndex:t,pageSize:i,sortBy:a,sortDirection:o})=>{this.query.set(e),this.pageIndex.set(t),this.pageSize.set(i),this.sortBy.set(a),this.sortDirection.set(o)})}onSortChange(e){this.setFiltersToRoute({sortBy:e.active,sortDirection:e.direction,pageIndex:null})}onPageChange(e){let t=null;e.pageSize===this.pageSize()&&(t=e.pageIndex+1>1?e.pageIndex+1:null),this.setFiltersToRoute({pageIndex:t,pageSize:e.pageSize!==5?e.pageSize:null})}onQueryChange(e){let t=e.target.value;this.setFiltersToRoute({query:t?encodeURIComponent(t):null,pageIndex:null})}onQueryRemove(){this.setFiltersToRoute({query:null,pageIndex:null})}onClear(){this.setFiltersToRoute({query:null,pageIndex:null,pageSize:null,sortBy:null,sortDirection:null})}onDeleted(e){this.data.update(t=>t.filter(i=>i.id!==e))}onExpand(e,t){this.expandedElement=this.expandedElement===t?null:t,this.cdr.markForCheck(),e.stopPropagation()}trackByPostId(e,t){return t.id}setFiltersToRoute(e){this.router.navigate([],{queryParams:e,queryParamsHandling:`merge`,replaceUrl:!0})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Fo({type:n,selectors:[[`app-post-list`]],viewQuery:function(t,i){t&1&&Om(i.portalContent,cb,5),t&2&&Eb()},decls:47,vars:35,consts:[[`menu`,`matMenu`],[1,`w-full`],[`matInput`,``,3,`input`,`ngModelChange`,`placeholder`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,3,`matTooltip`],[1,`flex`,`items-end`,`justify-end`,`gap-2`],[`mat-button`,``,3,`click`],[`mat-button`,``,3,`routerLink`],[`mat-table`,``,`matSort`,``,`matSortDisableClear`,``,`multiTemplateDataRows`,``,3,`matSortChange`,`fixedLayout`,`dataSource`,`matSortActive`,`matSortDirection`,`trackBy`],[`width`,`120`],[`width`,`auto`],[`width`,`50`],[`matColumnDef`,`id`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``,4,`matHeaderCellDef`],[`mat-cell`,``,4,`matCellDef`],[`matColumnDef`,`userId`],[`matColumnDef`,`title`],[`mat-cell`,``,`class`,`font-bold`,4,`matCellDef`],[`matColumnDef`,`body`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,4,`matHeaderCellDef`],[`matColumnDef`,`expand`],[`matColumnDef`,`expandedDetail`],[`mat-header-row`,``,4,`matHeaderRowDef`],[`mat-row`,``,4,`matRowDef`,`matRowDefColumns`],[`mat-row`,``,`class`,`expandable-row`,4,`matRowDef`,`matRowDefColumns`],[3,`page`,`pageSizeOptions`,`pageSize`,`pageIndex`,`length`],[`class`,`container py-4`,4,`cdkPortal`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`,`matTooltip`],[`mat-header-cell`,``,`mat-sort-header`,``,`disableClear`,``],[`mat-cell`,``],[`mat-cell`,``,1,`font-bold`],[`mat-header-cell`,``],[`mat-icon-button`,``,3,`matMenuTriggerFor`],[`mat-menu-item`,``,3,`routerLink`],[`mat-menu-item`,``,3,`deleted`,`appPostDelete`],[`mat-icon-button`,``,3,`click`],[3,`my-2`],[3,`id`],[1,`align-baseline`],[1,`font-bold`],[`mat-header-row`,``],[`mat-row`,``],[`mat-row`,``,1,`expandable-row`],[1,`container`,`py-4`],[`mat-button`,``,`color`,`primary`,3,`routerLink`]],template:function(t,i){t&1&&(Hs(0,`mat-form-field`,1)(1,`mat-label`),$b(2),Jb(3,`translate`),Gl(),Hs(4,`input`,2),Jb(5,`translate`),zw(),Mm(`input`,function(o){return i.onQueryChange(o)})(`ngModelChange`,function(o){return i.query.set(o)}),Gl(),nb(6,qi,5,6,`button`,3),Gl(),Hs(7,`div`,4)(8,`button`,5),Mm(`click`,function(){return i.onClear()}),$b(9),Jb(10,`translate`),Gl(),Hs(11,`a`,6),Jb(12,`localize`),$b(13),Jb(14,`translate`),Gl()(),Hs(15,`table`,7),Mm(`matSortChange`,function(o){return i.onSortChange(o)}),Hs(16,`colgroup`),Cm(17,`col`,8)(18,`col`,9)(19,`col`,10)(20,`col`,10),Gl(),Zl(21,11),mm(22,Xi,3,3,`th`,12)(23,Ki,2,1,`td`,13),Yl(),Zl(24,14),mm(25,Gi,3,3,`th`,12)(26,Zi,2,1,`td`,13),Yl(),Zl(27,15),mm(28,Ji,3,3,`th`,12)(29,ea,2,1,`td`,16),Yl(),Zl(30,17),mm(31,ta,3,3,`th`,12)(32,na,2,1,`td`,13),Yl(),Zl(33,18),mm(34,ia,2,0,`th`,19)(35,aa,27,25,`td`,13),Yl(),Zl(36,20),mm(37,oa,3,3,`th`,19)(38,la,5,4,`td`,13),Yl(),Zl(39,21),mm(40,ca,3,3,`td`,13),Yl(),mm(41,ma,1,0,`tr`,22)(42,ua,1,0,`tr`,23)(43,ha,1,0,`tr`,24),Gl(),Hs(44,`mat-paginator`,25),Jb(45,`translate`),Mm(`page`,function(o){return i.onPageChange(o)}),Gl(),mm(46,pa,5,8,`div`,26)),t&2&&(rw(2),Bm(tT(3,20,`input.search.label`)),rw(2),wm(`placeholder`,tT(5,22,`input.search.placeholder`))(`ngModel`,i.query()),Ww(),rw(2),ob(i.query()?6:-1),rw(3),Bm(tT(10,24,`uni.clear-filters`)),rw(2),wm(`routerLink`,Qb(32,wt,tT(12,26,`/`+i.ROUTE_DEFINITION.POSTS.CREATE))),rw(2),Bm(tT(14,28,`uni.create`)),rw(2),wm(`fixedLayout`,!0)(`dataSource`,i.data())(`matSortActive`,i.sortBy())(`matSortDirection`,i.sortDirection())(`trackBy`,i.trackByPostId),rw(26),wm(`matHeaderRowDef`,i.displayedColumnsExpanded),rw(),wm(`matRowDefColumns`,i.displayedColumnsExpanded),rw(),wm(`matRowDefColumns`,Kb(34,$i)),rw(),wm(`pageSizeOptions`,i.pageSizeOptions)(`pageSize`,i.pageSize())(`pageIndex`,i.pageIndex()-1)(`length`,i.totalCount()),Vo(`aria-label`,tT(45,30,`uni.aria-label.select-page-of-posts`)))},dependencies:[Hr,bn,Lr$1,Zi$1,$p,yl,vl,Vh,ma$1,ti,Ft,ir$1,Q8,K8,qe$1,Oe,si,be,Se,ri,pa$1,Bt,yi,bt,_i,Ti,bi,Ci,Si,vi,wi,Ri,Di,Mi,xi,ki,ja,_r,Ii,vd,cz,me$1,cb,ol,NS,az],styles:[`[_nghost-%COMP%]{width:100%;margin-right:auto;margin-left:auto;padding-right:1rem;padding-left:1rem}@media(min-width:640px){[_nghost-%COMP%]{max-width:640px}}@media(min-width:768px){[_nghost-%COMP%]{max-width:768px}}@media(min-width:1024px){[_nghost-%COMP%]{max-width:1024px}}@media(min-width:1280px){[_nghost-%COMP%]{max-width:1280px}}@media(min-width:1536px){[_nghost-%COMP%]{max-width:1536px}}[_nghost-%COMP%]{display:block}[_nghost-%COMP%] > [_ngcontent-%COMP%]:not([hidden]) ~ [_ngcontent-%COMP%]:not([hidden]){--%NS%tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--%NS%tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--%NS%tw-space-y-reverse))}[_nghost-%COMP%]{padding-top:1rem;padding-bottom:1rem}tr.expandable-row[_ngcontent-%COMP%]{height:0px}`],data:{animation:[ga(`detailExpand`,[va(`collapsed`,_a({height:`0px`,minHeight:`0`})),va(`expanded`,_a({height:`*`})),ya(`expanded <=> collapsed`,fa(`225ms cubic-bezier(0.4, 0.0, 0.2, 1)`))])]}})}}return n})();export{Qr as PostListComponent};