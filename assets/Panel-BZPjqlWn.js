import{C as e,D as t,F as n,H as r,I as i,J as a,K as o,L as s,N as c,P as l,S as u,U as d,Z as f,_ as p,a as m,g as h,j as g,p as _,q as v,u as y,v as b,y as x}from"./vue-6atPmHqC.js";import{t as S}from"./asset-OsyxiWGQ.js";import{t as ee}from"./toolbar--L70l0KR.js";import{i as C,t as w}from"./button-DsgIoLeT.js";import{t as te}from"./splitbutton-BszEj6xM.js";import{t as ne}from"./inputtext-BcvZ-lD2.js";import{n as re,t as ie}from"./inputicon-CQKEeyFz.js";import{i as ae,n as oe,r as se,t as ce}from"./accordion-DhRfRWQl.js";import{n as T,r as le,t as E}from"./tab-BQuftAc0.js";import{n as ue,t as D}from"./tabpanel-BuGBIhr8.js";import{t as O}from"./classnames-CRHlWn3X.js";import{t as k}from"./minus-BR-TKMCM.js";import{t as A}from"./plus-Dj0NbtmY.js";import{At as de,B as fe,F as pe,L as me,M as he,St as ge,at as _e,lt as ve,m as j,r as M,rt as N,t as P}from"./basecomponent-WWhiyXT9.js";import{t as F}from"./divider--ka8WjYZ.js";import{i as I}from"./overlayeventbus-9Oup2kGi.js";import{t as ye}from"./scrollpanel-BFIWnAnA.js";import{n as be,r as xe,t as L}from"./step-pnha3sx5.js";import{t as Se}from"./menu-BrzwcBWe.js";import{t as Ce}from"./_plugin-vue_export-helper-BDNMzG2s.js";var we=M.extend({name:`panel`,style:`
    .p-panel {
        display: block;
        border: 1px solid dt('panel.border.color');
        border-radius: dt('panel.border.radius');
        background: dt('panel.background');
        color: dt('panel.color');
    }

    .p-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: dt('panel.header.padding');
        background: dt('panel.header.background');
        color: dt('panel.header.color');
        border-style: solid;
        border-width: dt('panel.header.border.width');
        border-color: dt('panel.header.border.color');
        border-radius: dt('panel.header.border.radius');
    }

    .p-panel-toggleable .p-panel-header {
        padding: dt('panel.toggleable.header.padding');
    }

    .p-panel-title {
        line-height: 1;
        font-weight: dt('panel.title.font.weight');
    }

    .p-panel-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panel-content-wrapper {
        min-height: 0;
    }

    .p-panel-content {
        padding: dt('panel.content.padding');
    }

    .p-panel-footer {
        padding: dt('panel.footer.padding');
    }
`,classes:{root:function(e){return[`p-panel p-component`,{"p-panel-toggleable":e.props.toggleable}]},header:`p-panel-header`,title:`p-panel-title`,headerActions:`p-panel-header-actions`,pcToggleButton:`p-panel-toggle-button`,contentContainer:`p-panel-content-container`,contentWrapper:`p-panel-content-wrapper`,content:`p-panel-content`,footer:`p-panel-footer`}}),R={name:`Panel`,extends:{name:`BasePanel`,extends:P,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:function(){return{severity:`secondary`,text:!0,rounded:!0}}}},style:we,provide:function(){return{$pcPanel:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data:function(){return{d_collapsed:this.collapsed}},watch:{collapsed:function(e){this.d_collapsed=e}},methods:{toggle:function(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header},dataP:function(){return O({toggleable:this.toggleable})}},components:{PlusIcon:A,MinusIcon:k,Button:w},directives:{ripple:C}},Te=[`data-p`],Ee=[`data-p`],De=[`id`],Oe=[`id`,`aria-labelledby`];R.render=function(i,o,c,u,_,v){var S=n(`Button`);return g(),x(`div`,t({class:i.cx(`root`),"data-p":v.dataP},i.ptmi(`root`)),[h(`div`,t({class:i.cx(`header`),"data-p":v.dataP},i.ptm(`header`)),[l(i.$slots,`header`,{id:i.$id+`_header`,class:a(i.cx(`title`)),collapsed:_.d_collapsed},function(){return[i.header?(g(),x(`span`,t({key:0,id:i.$id+`_header`,class:i.cx(`title`)},i.ptm(`title`)),f(i.header),17,De)):b(``,!0)]}),h(`div`,t({class:i.cx(`headerActions`)},i.ptm(`headerActions`)),[l(i.$slots,`icons`),i.toggleable?l(i.$slots,`togglebutton`,{key:0,collapsed:_.d_collapsed,toggleCallback:function(e){return v.toggle(e)},keydownCallback:function(e){return v.onKeyDown(e)}},function(){return[e(S,t({id:i.$id+`_header`,class:i.cx(`pcToggleButton`),"aria-label":v.buttonAriaLabel,"aria-controls":i.$id+`_content`,"aria-expanded":!_.d_collapsed,unstyled:i.unstyled,onClick:o[0]||=function(e){return v.toggle(e)},onKeydown:o[1]||=function(e){return v.onKeyDown(e)}},i.toggleButtonProps,{pt:i.ptm(`pcToggleButton`)}),{icon:r(function(e){return[l(i.$slots,i.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:_.d_collapsed},function(){return[(g(),p(s(_.d_collapsed?`PlusIcon`:`MinusIcon`),t({class:e.class},i.ptm(`pcToggleButton`).icon),null,16,[`class`]))]})]}),_:3},16,[`id`,`class`,`aria-label`,`aria-controls`,`aria-expanded`,`unstyled`,`pt`])]}):b(``,!0)],16)],16,Ee),e(m,t({name:`p-collapsible`},i.ptm(`transition`)),{default:r(function(){return[d(h(`div`,t({id:i.$id+`_content`,class:i.cx(`contentContainer`),role:`region`,"aria-labelledby":i.$id+`_header`},i.ptm(`contentContainer`)),[h(`div`,t({class:i.cx(`contentWrapper`)},i.ptm(`contentWrapper`)),[h(`div`,t({class:i.cx(`content`)},i.ptm(`content`)),[l(i.$slots,`default`)],16),i.$slots.footer?(g(),x(`div`,t({key:0,class:i.cx(`footer`)},i.ptm(`footer`)),[l(i.$slots,`footer`)],16)):b(``,!0)],16)],16,Oe),[[y,!_.d_collapsed]])]}),_:3},16)],16,Te)};var ke=M.extend({name:`fieldset`,style:`
    .p-fieldset {
        background: dt('fieldset.background');
        border: 1px solid dt('fieldset.border.color');
        border-radius: dt('fieldset.border.radius');
        color: dt('fieldset.color');
        padding: dt('fieldset.padding');
        margin: 0;
    }

    .p-fieldset-legend {
        background: dt('fieldset.legend.background');
        border-radius: dt('fieldset.legend.border.radius');
        border-width: dt('fieldset.legend.border.width');
        border-style: solid;
        border-color: dt('fieldset.legend.border.color');
        color: dt('fieldset.legend.color');
        padding: dt('fieldset.legend.padding');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend {
        padding: 0;
    }

    .p-fieldset-toggle-button {
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        text-decoration: none;
        display: flex;
        gap: dt('fieldset.legend.gap');
        align-items: center;
        justify-content: center;
        padding: dt('fieldset.legend.padding');
        background: transparent;
        border: 0 none;
        border-radius: dt('fieldset.legend.border.radius');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
        outline-color: transparent;
    }

    .p-fieldset-legend-label {
        font-weight: dt('fieldset.legend.font.weight');
    }

    .p-fieldset-toggle-button:focus-visible {
        box-shadow: dt('fieldset.legend.focus.ring.shadow');
        outline: dt('fieldset.legend.focus.ring.width') dt('fieldset.legend.focus.ring.style') dt('fieldset.legend.focus.ring.color');
        outline-offset: dt('fieldset.legend.focus.ring.offset');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover {
        color: dt('fieldset.legend.hover.color');
        background: dt('fieldset.legend.hover.background');
    }

    .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.color');
        transition: color dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.hover.color');
    }

    .p-fieldset-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-fieldset-content-wrapper {
        min-height: 0;
    }

    .p-fieldset-content {
        padding: dt('fieldset.content.padding');
    }
`,classes:{root:function(e){return[`p-fieldset p-component`,{"p-fieldset-toggleable":e.props.toggleable}]},legend:`p-fieldset-legend`,legendLabel:`p-fieldset-legend-label`,toggleButton:`p-fieldset-toggle-button`,toggleIcon:`p-fieldset-toggle-icon`,contentContainer:`p-fieldset-content-container`,contentWrapper:`p-fieldset-content-wrapper`,content:`p-fieldset-content`}}),z={name:`Fieldset`,extends:{name:`BaseFieldset`,extends:P,props:{legend:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:null,default:null}},style:ke,provide:function(){return{$pcFieldset:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data:function(){return{d_collapsed:this.collapsed}},watch:{collapsed:function(e){this.d_collapsed=e}},methods:{toggle:function(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.legend},dataP:function(){return O({toggleable:this.toggleable})}},directives:{ripple:C},components:{PlusIcon:A,MinusIcon:k}};function B(e){"@babel/helpers - typeof";return B=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},B(e)}function V(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function H(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?V(Object(n),!0).forEach(function(t){Ae(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):V(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Ae(e,t,n){return(t=je(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function je(e){var t=Me(e,`string`);return B(t)==`symbol`?t:t+``}function Me(e,t){if(B(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(B(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var Ne=[`data-p`],Pe=[`data-p`],Fe=[`id`],Ie=[`id`,`aria-controls`,`aria-expanded`,`aria-label`],Le=[`id`,`aria-labelledby`];z.render=function(n,o,c,u,_,v){var S=i(`ripple`);return g(),x(`fieldset`,t({class:n.cx(`root`),"data-p":v.dataP},n.ptmi(`root`)),[h(`legend`,t({class:n.cx(`legend`),"data-p":v.dataP},n.ptm(`legend`)),[l(n.$slots,`legend`,{toggleCallback:v.toggle},function(){return[n.toggleable?b(``,!0):(g(),x(`span`,t({key:0,id:n.$id+`_header`,class:n.cx(`legendLabel`)},n.ptm(`legendLabel`)),f(n.legend),17,Fe)),n.toggleable?d((g(),x(`button`,t({key:1,id:n.$id+`_header`,type:`button`,"aria-controls":n.$id+`_content`,"aria-expanded":!_.d_collapsed,"aria-label":v.buttonAriaLabel,class:n.cx(`toggleButton`),onClick:o[0]||=function(){return v.toggle&&v.toggle.apply(v,arguments)},onKeydown:o[1]||=function(){return v.onKeyDown&&v.onKeyDown.apply(v,arguments)}},H(H({},n.toggleButtonProps),n.ptm(`toggleButton`))),[l(n.$slots,n.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:_.d_collapsed,class:a(n.cx(`toggleIcon`))},function(){return[(g(),p(s(_.d_collapsed?`PlusIcon`:`MinusIcon`),t({class:n.cx(`toggleIcon`)},n.ptm(`toggleIcon`)),null,16,[`class`]))]}),h(`span`,t({class:n.cx(`legendLabel`)},n.ptm(`legendLabel`)),f(n.legend),17)],16,Ie)),[[S]]):b(``,!0)]})],16,Pe),e(m,t({name:`p-collapsible`},n.ptm(`transition`)),{default:r(function(){return[d(h(`div`,t({id:n.$id+`_content`,class:n.cx(`contentContainer`),role:`region`,"aria-labelledby":n.$id+`_header`},n.ptm(`contentContainer`)),[h(`div`,t({class:n.cx(`contentWrapper`)},n.ptm(`contentWrapper`)),[h(`div`,t({class:n.cx(`content`)},n.ptm(`content`)),[l(n.$slots,`default`)],16)],16)],16,Le),[[y,!_.d_collapsed]])]}),_:3},16)],16,Ne)};var Re=M.extend({name:`card`,style:`
    .p-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .p-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .p-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .p-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .p-card-subtitle {
        color: dt('card.subtitle.color');
    }
`,classes:{root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`}}),U={name:`Card`,extends:{name:`BaseCard`,extends:P,style:Re,provide:function(){return{$pcCard:this,$parentInstance:this}}},inheritAttrs:!1};U.render=function(e,n,r,i,a,o){return g(),x(`div`,t({class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.header?(g(),x(`div`,t({key:0,class:e.cx(`header`)},e.ptm(`header`)),[l(e.$slots,`header`)],16)):b(``,!0),h(`div`,t({class:e.cx(`body`)},e.ptm(`body`)),[e.$slots.title||e.$slots.subtitle?(g(),x(`div`,t({key:0,class:e.cx(`caption`)},e.ptm(`caption`)),[e.$slots.title?(g(),x(`div`,t({key:0,class:e.cx(`title`)},e.ptm(`title`)),[l(e.$slots,`title`)],16)):b(``,!0),e.$slots.subtitle?(g(),x(`div`,t({key:1,class:e.cx(`subtitle`)},e.ptm(`subtitle`)),[l(e.$slots,`subtitle`)],16)):b(``,!0)],16)):b(``,!0),h(`div`,t({class:e.cx(`content`)},e.ptm(`content`)),[l(e.$slots,`content`)],16),e.$slots.footer?(g(),x(`div`,t({key:1,class:e.cx(`footer`)},e.ptm(`footer`)),[l(e.$slots,`footer`)],16)):b(``,!0)],16)],16)};var ze=M.extend({name:`splitter`,style:`
    .p-splitter {
        display: flex;
        flex-wrap: nowrap;
        border: 1px solid dt('splitter.border.color');
        background: dt('splitter.background');
        border-radius: dt('border.radius.md');
        color: dt('splitter.color');
    }

    .p-splitter-vertical {
        flex-direction: column;
    }

    .p-splitter-gutter {
        flex-grow: 0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        background: dt('splitter.gutter.background');
    }

    .p-splitter-gutter-handle {
        border-radius: dt('splitter.handle.border.radius');
        background: dt('splitter.handle.background');
        transition:
            outline-color dt('splitter.transition.duration'),
            box-shadow dt('splitter.transition.duration');
        outline-color: transparent;
    }

    .p-splitter-gutter-handle:focus-visible {
        box-shadow: dt('splitter.handle.focus.ring.shadow');
        outline: dt('splitter.handle.focus.ring.width') dt('splitter.handle.focus.ring.style') dt('splitter.handle.focus.ring.color');
        outline-offset: dt('splitter.handle.focus.ring.offset');
    }

    .p-splitter-horizontal.p-splitter-resizing {
        cursor: col-resize;
        user-select: none;
    }

    .p-splitter-vertical.p-splitter-resizing {
        cursor: row-resize;
        user-select: none;
    }

    .p-splitter-horizontal > .p-splitter-gutter > .p-splitter-gutter-handle {
        height: dt('splitter.handle.size');
        width: 100%;
    }

    .p-splitter-vertical > .p-splitter-gutter > .p-splitter-gutter-handle {
        width: dt('splitter.handle.size');
        height: 100%;
    }

    .p-splitter-horizontal > .p-splitter-gutter {
        cursor: col-resize;
    }

    .p-splitter-vertical > .p-splitter-gutter {
        cursor: row-resize;
    }

    .p-splitterpanel {
        flex-grow: 1;
        overflow: hidden;
    }

    .p-splitterpanel-nested {
        display: flex;
    }

    .p-splitterpanel .p-splitter {
        flex-grow: 1;
        min-width: 0;
        min-height: 0;
        border: 0 none;
    }
`,classes:{root:function(e){return[`p-splitter p-component`,`p-splitter-`+e.props.layout]},gutter:`p-splitter-gutter`,gutterHandle:`p-splitter-gutter-handle`}}),Be={name:`BaseSplitter`,extends:P,props:{layout:{type:String,default:`horizontal`},gutterSize:{type:Number,default:4},stateKey:{type:String,default:null},stateStorage:{type:String,default:`session`},step:{type:Number,default:5}},style:ze,provide:function(){return{$pcSplitter:this,$parentInstance:this}}};function W(e){"@babel/helpers - typeof";return W=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},W(e)}function G(e,t,n){return(t=Ve(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ve(e){var t=He(e,`string`);return W(t)==`symbol`?t:t+``}function He(e,t){if(W(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(W(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function K(e){return Ke(e)||Ge(e)||We(e)||Ue()}function Ue(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function We(e,t){if(e){if(typeof e==`string`)return q(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?q(e,t):void 0}}function Ge(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function Ke(e){if(Array.isArray(e))return q(e)}function q(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}var J={name:`Splitter`,extends:Be,inheritAttrs:!1,emits:[`resizestart`,`resizeend`,`resize`],dragging:!1,mouseMoveListener:null,mouseUpListener:null,touchMoveListener:null,touchEndListener:null,size:null,gutterElement:null,startPos:null,prevPanelElement:null,nextPanelElement:null,nextPanelSize:null,prevPanelSize:null,panelSizes:null,prevPanelIndex:null,timer:null,data:function(){return{prevSize:null}},mounted:function(){this.initializePanels()},watch:{panelSizeConfig:function(){this.initializePanels()}},beforeUnmount:function(){this.clear(),this.unbindMouseListeners()},methods:{isSplitterPanel:function(e){return e.type.name===`SplitterPanel`},getPanelSize:function(e){return(e.props&&de(e.props.size)?e.props.size:null)??100/this.panels.length},initializePanels:function(){var e=this;if(this.panels&&this.panels.length){var t=!1;if(this.isStateful()&&(t=this.restoreState()),!t){var n=K(this.$el.children).filter(function(e){return e.getAttribute(`data-pc-name`)===`splitterpanel`}),r=[];this.panels.map(function(t,i){var a=e.getPanelSize(t);r[i]=a,n[i].style.flexBasis=`calc(`+a+`% - `+(e.panels.length-1)*e.gutterSize+`px)`}),this.panelSizes=r,this.prevSize=parseFloat(r[0]).toFixed(4)}}},onResizeStart:function(e,t,n){this.gutterElement=e.currentTarget||e.target.parentElement,this.size=this.horizontal?he(this.$el):pe(this.$el),n||(this.dragging=!0,this.startPos=this.layout===`horizontal`?e.pageX||e.changedTouches[0].pageX:e.pageY||e.changedTouches[0].pageY),this.prevPanelElement=this.gutterElement.previousElementSibling,this.nextPanelElement=this.gutterElement.nextElementSibling,n?(this.prevPanelSize=this.horizontal?N(this.prevPanelElement,!0):j(this.prevPanelElement,!0),this.nextPanelSize=this.horizontal?N(this.nextPanelElement,!0):j(this.nextPanelElement,!0)):(this.prevPanelSize=100*(this.horizontal?N(this.prevPanelElement,!0):j(this.prevPanelElement,!0))/this.size,this.nextPanelSize=100*(this.horizontal?N(this.nextPanelElement,!0):j(this.nextPanelElement,!0))/this.size),this.prevPanelIndex=t,this.$emit(`resizestart`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter[t].setAttribute(`data-p-gutter-resizing`,!0),this.$el.setAttribute(`data-p-resizing`,!0)},onResize:function(e,t,n){var r,i,a;n?this.horizontal?(i=100*(this.prevPanelSize+t)/this.size,a=100*(this.nextPanelSize-t)/this.size):(i=100*(this.prevPanelSize-t)/this.size,a=100*(this.nextPanelSize+t)/this.size):(r=this.horizontal?me(this.$el)?(this.startPos-e.pageX)*100/this.size:(e.pageX-this.startPos)*100/this.size:(e.pageY-this.startPos)*100/this.size,i=this.prevPanelSize+r,a=this.nextPanelSize-r),this.validateResize(i,a)||(i=Math.min(Math.max(this.prevPanelMinSize,i),100-this.nextPanelMinSize),a=Math.min(Math.max(this.nextPanelMinSize,a),100-this.prevPanelMinSize)),this.prevPanelElement.style.flexBasis=`calc(`+i+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.nextPanelElement.style.flexBasis=`calc(`+a+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.panelSizes[this.prevPanelIndex]=i,this.panelSizes[this.prevPanelIndex+1]=a,this.prevSize=parseFloat(i).toFixed(4),this.$emit(`resize`,{originalEvent:e,sizes:this.panelSizes})},onResizeEnd:function(e){this.isStateful()&&this.saveState(),this.$emit(`resizeend`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter.forEach(function(e){return e.setAttribute(`data-p-gutter-resizing`,!1)}),this.$el.setAttribute(`data-p-resizing`,!1),this.clear()},repeat:function(e,t,n){this.onResizeStart(e,t,!0),this.onResize(e,n,!0)},setTimer:function(e,t,n){var r=this;this.timer||=setInterval(function(){r.repeat(e,t,n)},40)},clearTimer:function(){this.timer&&=(clearInterval(this.timer),null)},onGutterKeyUp:function(){this.clearTimer(),this.onResizeEnd()},onGutterKeyDown:function(e,t){switch(e.code){case`ArrowLeft`:this.layout===`horizontal`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowRight`:this.layout===`horizontal`&&this.setTimer(e,t,this.step),e.preventDefault();break;case`ArrowDown`:this.layout===`vertical`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowUp`:this.layout===`vertical`&&this.setTimer(e,t,this.step),e.preventDefault()}},onGutterMouseDown:function(e,t){this.onResizeStart(e,t),this.bindMouseListeners()},onGutterTouchStart:function(e,t){this.onResizeStart(e,t),this.bindTouchListeners(),e.preventDefault()},onGutterTouchMove:function(e){this.onResize(e),e.preventDefault()},onGutterTouchEnd:function(e){this.onResizeEnd(e),this.unbindTouchListeners(),e.preventDefault()},bindMouseListeners:function(){var e=this;this.mouseMoveListener||(this.mouseMoveListener=function(t){return e.onResize(t)},document.addEventListener(`mousemove`,this.mouseMoveListener)),this.mouseUpListener||(this.mouseUpListener=function(t){e.onResizeEnd(t),e.unbindMouseListeners()},document.addEventListener(`mouseup`,this.mouseUpListener))},bindTouchListeners:function(){var e=this;this.touchMoveListener||(this.touchMoveListener=function(t){return e.onResize(t.changedTouches[0])},document.addEventListener(`touchmove`,this.touchMoveListener)),this.touchEndListener||(this.touchEndListener=function(t){e.resizeEnd(t),e.unbindTouchListeners()},document.addEventListener(`touchend`,this.touchEndListener))},validateResize:function(e,t){return!(e>100||e<0||t>100||t<0||this.prevPanelMinSize>e||this.nextPanelMinSize>t)},unbindMouseListeners:function(){this.mouseMoveListener&&=(document.removeEventListener(`mousemove`,this.mouseMoveListener),null),this.mouseUpListener&&=(document.removeEventListener(`mouseup`,this.mouseUpListener),null)},unbindTouchListeners:function(){this.touchMoveListener&&=(document.removeEventListener(`touchmove`,this.touchMoveListener),null),this.touchEndListener&&=(document.removeEventListener(`touchend`,this.touchEndListener),null)},clear:function(){this.dragging=!1,this.size=null,this.startPos=null,this.prevPanelElement=null,this.nextPanelElement=null,this.prevPanelSize=null,this.nextPanelSize=null,this.gutterElement=null,this.prevPanelIndex=null},isStateful:function(){return this.stateKey!=null},getStorage:function(){switch(this.stateStorage){case`local`:return window.localStorage;case`session`:return window.sessionStorage;default:throw Error(this.stateStorage+` is not a valid value for the state storage, supported values are "local" and "session".`)}},saveState:function(){ve(this.panelSizes)&&this.getStorage().setItem(this.stateKey,JSON.stringify(this.panelSizes))},restoreState:function(){var e=this,t=this.getStorage().getItem(this.stateKey);return t?(this.panelSizes=JSON.parse(t),K(this.$el.children).filter(function(e){return e.getAttribute(`data-pc-name`)===`splitterpanel`}).forEach(function(t,n){t.style.flexBasis=`calc(`+e.panelSizes[n]+`% - `+(e.panels.length-1)*e.gutterSize+`px)`}),!0):!1},resetState:function(){this.initializePanels()}},computed:{panels:function(){var e=this,t=[];return this.$slots.default().forEach(function(n){e.isSplitterPanel(n)?t.push(n):n.children instanceof Array&&n.children.forEach(function(n){e.isSplitterPanel(n)&&t.push(n)})}),t},panelSizeConfig:function(){var e=this;return this.panels.map(function(t){return e.getPanelSize(t)}).join(`,`)},gutterStyle:function(){return this.horizontal?{width:this.gutterSize+`px`}:{height:this.gutterSize+`px`}},horizontal:function(){return this.layout===`horizontal`},getPTOptions:function(){return{context:{nested:this.$parentInstance?.nestedState}}},prevPanelMinSize:function(){var e=I(this.panels[this.prevPanelIndex],`minSize`);return this.panels[this.prevPanelIndex].props&&e?e:0},nextPanelMinSize:function(){var e=I(this.panels[this.prevPanelIndex+1],`minSize`);return this.panels[this.prevPanelIndex+1].props&&e?e:0},dataP:function(){return O(G(G({},this.layout,this.layout),`nested`,this.$parentInstance?.nestedState!=null))}}},qe=[`data-p`],Je=[`onMousedown`,`onTouchstart`,`onTouchmove`,`onTouchend`,`data-p`],Ye=[`aria-orientation`,`aria-valuenow`,`onKeydown`,`data-p`];J.render=function(e,n,r,i,a,o){return g(),x(`div`,t({class:e.cx(`root`),"data-p-resizing":!1,"data-p":o.dataP},e.ptmi(`root`,o.getPTOptions)),[(g(!0),x(_,null,c(o.panels,function(r,i){return g(),x(_,{key:i},[(g(),p(s(r),{tabindex:`-1`})),i===o.panels.length-1?b(``,!0):(g(),x(`div`,t({key:0,ref_for:!0,ref:`gutter`,class:e.cx(`gutter`),tabindex:`-1`,onMousedown:function(e){return o.onGutterMouseDown(e,i)},onTouchstart:function(e){return o.onGutterTouchStart(e,i)},onTouchmove:function(e){return o.onGutterTouchMove(e,i)},onTouchend:function(e){return o.onGutterTouchEnd(e,i)},"data-p-gutter-resizing":!1,"data-p":o.dataP},{ref_for:!0},e.ptm(`gutter`)),[h(`div`,t({class:e.cx(`gutterHandle`),role:`separator`,tabindex:`0`,style:[o.gutterStyle],"aria-orientation":e.layout,"aria-valuenow":a.prevSize,onKeyup:n[0]||=function(){return o.onGutterKeyUp&&o.onGutterKeyUp.apply(o,arguments)},onKeydown:function(e){return o.onGutterKeyDown(e,i)},"data-p":o.dataP},{ref_for:!0},e.ptm(`gutterHandle`)),null,16,Ye)],16,Je))],64)}),128))],16,qe)};var Xe=M.extend({name:`splitterpanel`,classes:{root:function(e){return[`p-splitterpanel`,{"p-splitterpanel-nested":e.instance.isNested}]}}}),Y={name:`SplitterPanel`,extends:{name:`BaseSplitterPanel`,extends:P,props:{size:{type:Number,default:null},minSize:{type:Number,default:null}},style:Xe,provide:function(){return{$pcSplitterPanel:this,$parentInstance:this}}},inheritAttrs:!1,data:function(){return{nestedState:null}},computed:{isNested:function(){var e=this;return this.$slots.default().some(function(t){return e.nestedState=t.type.name===`Splitter`||null,e.nestedState})},getPTOptions:function(){return{context:{nested:this.isNested}}}}};Y.render=function(e,n,r,i,a,o){return g(),x(`div`,t({ref:`container`,class:e.cx(`root`)},e.ptmi(`root`,o.getPTOptions)),[l(e.$slots,`default`)],16)};var Ze=M.extend({name:`steppanels`,classes:{root:`p-steppanels`}}),X={name:`StepPanels`,extends:{name:`BaseStepPanels`,extends:P,style:Ze,provide:function(){return{$pcStepPanels:this,$parentInstance:this}}},inheritAttrs:!1};X.render=function(e,n,r,i,a,o){return g(),x(`div`,t({class:e.cx(`root`)},e.ptmi(`root`)),[l(e.$slots,`default`)],16)};var Qe=M.extend({name:`steppanel`,classes:{root:function(e){var t=e.instance;return[`p-steppanel`,{"p-steppanel-active":t.isVertical&&t.active}]},contentWrapper:`p-steppanel-content-wrapper`,content:`p-steppanel-content`}}),Z={name:`StepperSeparator`,hostName:`Stepper`,extends:P,inject:{$pcStepper:{default:null}}};Z.render=function(e,n,r,i,a,o){return g(),x(`span`,t({class:e.cx(`separator`)},e.ptmo(o.$pcStepper.pt,`separator`)),null,16)};var Q={name:`StepPanel`,extends:{name:`BaseStepPanel`,extends:P,props:{value:{type:[String,Number],default:void 0},asChild:{type:Boolean,default:!1},as:{type:[String,Object],default:`DIV`}},style:Qe,provide:function(){return{$pcStepPanel:this,$parentInstance:this}}},inheritAttrs:!1,inject:{$pcStepper:{default:null},$pcStepItem:{default:null},$pcStepList:{default:null}},data:function(){return{isSeparatorVisible:!1}},mounted:function(){this.updateSeparator()},updated:function(){this.updateSeparator()},methods:{updateSeparator:function(){if(this.$el){var e=fe(this.$pcStepper.$el,`[data-pc-name="step"]`),t=_e(this.isVertical?this.$pcStepItem?.$el:this.$pcStepList?.$el,`[data-pc-name="step"]`),n=ge(t,e);this.isSeparatorVisible=this.isVertical&&n!==e.length-1}},getPTOptions:function(e){return(e===`root`?this.ptmi:this.ptm)(e,{context:{active:this.active}})},updateValue:function(e){this.$pcStepper.updateValue(e)}},computed:{active:function(){return(this.$pcStepItem?this.$pcStepItem?.value:this.value)===this.$pcStepper?.d_value},isVertical:function(){return!!this.$pcStepItem},activeValue:function(){return this.isVertical?this.$pcStepItem?.value:this.value},id:function(){return`${this.$pcStepper?.$id}_steppanel_${this.activeValue}`},ariaControls:function(){return`${this.$pcStepper?.$id}_step_${this.activeValue}`},a11yAttrs:function(){return{id:this.id,role:`tabpanel`,"aria-controls":this.ariaControls,"data-pc-name":`steppanel`,"data-p-active":this.active}},ptParams:function(){return{context:{active:this.active}}},dataP:function(){return O({vertical:this.$pcStepItem!=null})}},components:{StepperSeparator:Z}},$e=[`data-p`];Q.render=function(e,i,a,o,c,u){var f=n(`StepperSeparator`);return u.isVertical?(g(),x(_,{key:0},[e.asChild?l(e.$slots,`default`,{key:1,active:u.active,a11yAttrs:u.a11yAttrs,activateCallback:function(e){return u.updateValue(e)}}):(g(),p(m,t({key:0,name:`p-collapsible`},e.ptm(`transition`)),{default:r(function(){return[d((g(),p(s(e.as),t({id:u.id,class:e.cx(`root`),role:`tabpanel`,"aria-controls":u.ariaControls,"data-p":u.dataP},u.getPTOptions(`root`)),{default:r(function(){return[h(`div`,t({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`,u.ptParams)),[c.isSeparatorVisible?(g(),p(f,{key:0,"data-p":u.dataP},null,8,[`data-p`])):b(``,!0),h(`div`,t({class:e.cx(`content`),"data-p":u.dataP},u.getPTOptions(`content`)),[l(e.$slots,`default`,{active:u.active,activateCallback:function(e){return u.updateValue(e)}})],16,$e)],16)]}),_:3},16,[`id`,`class`,`aria-controls`,`data-p`])),[[y,u.active]])]}),_:3},16))],64)):(g(),x(_,{key:1},[e.asChild?e.asChild&&u.active?l(e.$slots,`default`,{key:1,active:u.active,a11yAttrs:u.a11yAttrs,activateCallback:function(e){return u.updateValue(e)}}):b(``,!0):d((g(),p(s(e.as),t({key:0,id:u.id,class:e.cx(`root`),role:`tabpanel`,"aria-controls":u.ariaControls},u.getPTOptions(`root`)),{default:r(function(){return[l(e.$slots,`default`,{active:u.active,activateCallback:function(e){return u.updateValue(e)}})]}),_:3},16,[`id`,`class`,`aria-controls`])),[[y,u.active]])],64))};var et={class:`grid`},tt={class:`card`},nt={class:`card md-6`},rt={class:`body`},it={class:`card md-6`},$={class:`card md-6`},at={class:`card md-6`},ot={class:`md-6`},st=[`src`],ct={class:`row`},lt={class:`card md-6`},ut={class:`vdiv`},dt={class:`card`},ft={class:`card md-6`},pt={class:`card md-6`},mt={class:`row end`},ht={class:`row between`},gt={class:`row`},_t=Ce({__name:`Panel`,setup(t){let n=o(),i=[{label:`Refresh`,icon:`pi pi-refresh`},{label:`Export`,icon:`pi pi-upload`}],a=[{label:`Duplicate`,icon:`pi pi-copy`},{label:`Archive`,icon:`pi pi-inbox`}],s=[{q:`How do I invite teammates?`,a:`Open Settings → Members, enter their email addresses and pick a role. They get an invite link valid for 7 days.`},{q:`Can I export my data?`,a:`Yes. Every table has an export button that downloads CSV. Full workspace exports are available from Settings → Data.`},{q:`Which payment methods are supported?`,a:`All major cards, bank transfer for annual plans, and invoices for enterprise customers.`}];return(t,o)=>(g(),x(`div`,null,[o[37]||=h(`div`,{class:`page-header`},[h(`div`,null,[h(`h1`,null,`Panel`),h(`p`,null,`Containers for grouping and organizing content.`)])],-1),h(`div`,et,[h(`section`,tt,[o[1]||=h(`div`,{class:`card-title`},`Toolbar`,-1),e(v(ee),null,{start:r(()=>[e(v(w),{icon:`pi pi-plus`,label:`New`,class:`mr`}),e(v(w),{icon:`pi pi-print`,severity:`secondary`,text:``,"aria-label":`Print`}),e(v(w),{icon:`pi pi-upload`,severity:`secondary`,text:``,"aria-label":`Upload`})]),center:r(()=>[e(v(re),null,{default:r(()=>[e(v(ie),{class:`pi pi-search`}),e(v(ne),{placeholder:`Search`})]),_:1})]),end:r(()=>[e(v(te),{label:`Save`,model:a})]),_:1})]),h(`section`,nt,[o[2]||=h(`div`,{class:`card-title`},`Accordion`,-1),e(v(ce),{value:`0`},{default:r(()=>[(g(),x(_,null,c(s,(t,n)=>e(v(oe),{key:t.q,value:String(n)},{default:r(()=>[e(v(se),null,{default:r(()=>[u(f(t.q),1)]),_:2},1024),e(v(ae),null,{default:r(()=>[h(`p`,rt,f(t.a),1)]),_:2},1024)]),_:2},1032,[`value`])),64))]),_:1})]),h(`section`,it,[o[10]||=h(`div`,{class:`card-title`},`Tabs`,-1),e(v(le),{value:`overview`},{default:r(()=>[e(v(T),null,{default:r(()=>[e(v(E),{value:`overview`},{default:r(()=>[...o[3]||=[u(`Overview`,-1)]]),_:1}),e(v(E),{value:`activity`},{default:r(()=>[...o[4]||=[u(`Activity`,-1)]]),_:1}),e(v(E),{value:`team`},{default:r(()=>[...o[5]||=[u(`Team`,-1)]]),_:1}),e(v(E),{value:`disabled`,disabled:``},{default:r(()=>[...o[6]||=[u(`Billing`,-1)]]),_:1})]),_:1}),e(v(ue),null,{default:r(()=>[e(v(D),{value:`overview`},{default:r(()=>[...o[7]||=[h(`p`,{class:`body`},`The project is on track. 18 of 24 tasks are complete and the next milestone ships on December 12.`,-1)]]),_:1}),e(v(D),{value:`activity`},{default:r(()=>[...o[8]||=[h(`p`,{class:`body`},`Kenji merged three pull requests today and Amara updated the launch checklist.`,-1)]]),_:1}),e(v(D),{value:`team`},{default:r(()=>[...o[9]||=[h(`p`,{class:`body`},`Six people work on this project across design, engineering and marketing.`,-1)]]),_:1})]),_:1})]),_:1})]),h(`section`,$,[e(v(R),{header:`Panel with menu`,toggleable:``},{icons:r(()=>[e(v(w),{icon:`pi pi-cog`,severity:`secondary`,rounded:``,text:``,"aria-label":`Options`,onClick:o[0]||=e=>n.value.toggle(e)}),e(v(Se),{ref_key:`panelMenu`,ref:n,model:i,popup:``},null,512)]),footer:r(()=>[...o[11]||=[h(`span`,{class:`muted small`},`Updated 2 hours ago`,-1)]]),default:r(()=>[o[12]||=h(`p`,{class:`body`},`Panels group related content under a header. This one can be collapsed with the toggle button and has its own options menu.`,-1)]),_:1})]),h(`section`,at,[e(v(z),{legend:`Fieldset`,toggleable:``},{default:r(()=>[...o[13]||=[h(`p`,{class:`body`},`Fieldsets group form controls or related information. Click the legend to collapse it.`,-1)]]),_:1})]),h(`section`,ot,[e(v(U),{class:`demo-card`},{header:r(()=>[h(`img`,{src:v(S)(`images/uikit/lagoon.svg`),alt:`Lagoon illustration`,class:`card-img`},null,8,st)]),title:r(()=>[...o[14]||=[u(`Card`,-1)]]),subtitle:r(()=>[...o[15]||=[u(`With header image, content and footer`,-1)]]),content:r(()=>[...o[16]||=[h(`p`,{class:`body`},`Cards are flexible containers for a single subject: an article, a product or a profile.`,-1)]]),footer:r(()=>[h(`div`,ct,[e(v(w),{label:`Cancel`,severity:`secondary`,outlined:``,class:`grow`}),e(v(w),{label:`Save`,class:`grow`})])]),_:1})]),h(`section`,lt,[o[22]||=h(`div`,{class:`card-title`},`Divider`,-1),o[23]||=h(`p`,{class:`body`},`Content above a plain horizontal divider.`,-1),e(v(F)),o[24]||=h(`p`,{class:`body`},`Dividers can also carry a label.`,-1),e(v(F),{align:`center`,type:`dashed`},{default:r(()=>[...o[17]||=[h(`b`,null,`OR`,-1)]]),_:1}),h(`div`,ut,[o[19]||=h(`span`,null,`Left`,-1),e(v(F),{layout:`vertical`}),o[20]||=h(`span`,null,`Middle`,-1),e(v(F),{layout:`vertical`},{default:r(()=>[...o[18]||=[h(`i`,{class:`pi pi-star`},null,-1)]]),_:1}),o[21]||=h(`span`,null,`Right`,-1)])]),h(`section`,dt,[o[28]||=h(`div`,{class:`card-title`},`Splitter`,-1),e(v(J),{class:`splitter`},{default:r(()=>[e(v(Y),{size:30,"min-size":15,class:`sp`},{default:r(()=>[...o[25]||=[u(`Navigation`,-1)]]),_:1}),e(v(Y),{size:70},{default:r(()=>[e(v(J),{layout:`vertical`},{default:r(()=>[e(v(Y),{size:60,class:`sp`},{default:r(()=>[...o[26]||=[u(`Editor`,-1)]]),_:1}),e(v(Y),{size:40,class:`sp`},{default:r(()=>[...o[27]||=[u(`Console`,-1)]]),_:1})]),_:1})]),_:1})]),_:1})]),h(`section`,ft,[o[29]||=h(`div`,{class:`card-title`},`ScrollPanel`,-1),e(v(ye),{style:{width:`100%`,height:`12rem`}},{default:r(()=>[(g(),x(_,null,c(6,e=>h(`p`,{key:e,class:`body para`},` Paragraph `+f(e)+`. Release notes keep the whole team aligned: what shipped, what changed for customers, and what we learned along the way. Long content like this scrolls inside its own panel with a themed scrollbar. `,1)),64))]),_:1})]),h(`section`,pt,[o[36]||=h(`div`,{class:`card-title`},`Stepper`,-1),e(v(xe),{value:`1`},{default:r(()=>[e(v(be),null,{default:r(()=>[e(v(L),{value:`1`},{default:r(()=>[...o[30]||=[u(`Account`,-1)]]),_:1}),e(v(L),{value:`2`},{default:r(()=>[...o[31]||=[u(`Profile`,-1)]]),_:1}),e(v(L),{value:`3`},{default:r(()=>[...o[32]||=[u(`Done`,-1)]]),_:1})]),_:1}),e(v(X),null,{default:r(()=>[e(v(Q),{value:`1`},{default:r(({activateCallback:t})=>[o[33]||=h(`p`,{class:`body step-body`},`Choose an email and password for your new account.`,-1),h(`div`,mt,[e(v(w),{label:`Next`,icon:`pi pi-arrow-right`,"icon-pos":`right`,onClick:e=>t(`2`)},null,8,[`onClick`])])]),_:1}),e(v(Q),{value:`2`},{default:r(({activateCallback:t})=>[o[34]||=h(`p`,{class:`body step-body`},`Add your name, photo and time zone.`,-1),h(`div`,ht,[e(v(w),{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:e=>t(`1`)},null,8,[`onClick`]),e(v(w),{label:`Next`,icon:`pi pi-arrow-right`,"icon-pos":`right`,onClick:e=>t(`3`)},null,8,[`onClick`])])]),_:1}),e(v(Q),{value:`3`},{default:r(({activateCallback:t})=>[o[35]||=h(`p`,{class:`body step-body`},`All set — your workspace is ready.`,-1),h(`div`,gt,[e(v(w),{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:e=>t(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})])])]))}},[[`__scopeId`,`data-v-6ecfabaf`]]);export{_t as default};