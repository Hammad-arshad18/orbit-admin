import{A as e,C as t,D as n,F as r,H as i,J as a,K as o,L as s,N as c,P as l,S as u,X as d,Z as f,_ as p,a as m,d as h,g,j as _,k as ee,p as v,q as y,v as b,y as x}from"./vue-6atPmHqC.js";import{t as S}from"./asset-OsyxiWGQ.js";import{n as C,t as w}from"./button-DsgIoLeT.js";import{t as T}from"./overlaybadge-BWTAJCas.js";import{t as E}from"./avatar-C-bzG-fx.js";import{I as D,R as O,_ as k,d as A,r as j,t as M}from"./basecomponent-WWhiyXT9.js";import{t as N}from"./chip-BtxijYnc.js";import{t as P}from"./tag-BppPfG2J.js";import{t as F}from"./progressbar-zYrhLppI.js";import{t as I}from"./classnames-CRHlWn3X.js";import{t as L}from"./zindex-cO8iUN-n.js";import{t as te}from"./chevronup-CQ-6Y_Tj.js";import{t as ne}from"./scrollpanel-BFIWnAnA.js";import{t as re}from"./divider--ka8WjYZ.js";import{n as ie,t as ae}from"./utils-C-PAlvW7.js";import{t as R}from"./inputtext-BcvZ-lD2.js";import{t as oe}from"./knob-CR6VLDfZ.js";import{i as z,t as B}from"./format-Dk8hrWJm.js";import{r as se}from"./mock-CK7QB4A7.js";import{t as ce}from"./_plugin-vue_export-helper-BDNMzG2s.js";var le=j.extend({name:`avatargroup`,classes:{root:`p-avatar-group p-component`}}),V={name:`AvatarGroup`,extends:{name:`BaseAvatarGroup`,extends:M,style:le,provide:function(){return{$pcAvatarGroup:this,$parentInstance:this}}},inheritAttrs:!1};V.render=function(e,t,r,i,a,o){return _(),x(`div`,n({class:e.cx(`root`)},e.ptmi(`root`)),[l(e.$slots,`default`)],16)};var ue=j.extend({name:`progressspinner`,style:`
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`,classes:{root:`p-progressspinner`,spin:`p-progressspinner-spin`,circle:`p-progressspinner-circle`}}),H={name:`ProgressSpinner`,extends:{name:`BaseProgressSpinner`,extends:M,props:{strokeWidth:{type:String,default:`2`},fill:{type:String,default:`none`},animationDuration:{type:String,default:`2s`}},style:ue,provide:function(){return{$pcProgressSpinner:this,$parentInstance:this}}},inheritAttrs:!1,computed:{svgStyle:function(){return{"animation-duration":this.animationDuration}}}},de=[`fill`,`stroke-width`];H.render=function(e,t,r,i,a,o){return _(),x(`div`,n({class:e.cx(`root`),role:`progressbar`},e.ptmi(`root`)),[(_(),x(`svg`,n({class:e.cx(`spin`),viewBox:`25 25 50 50`,style:o.svgStyle},e.ptm(`spin`)),[g(`circle`,n({class:e.cx(`circle`),cx:`50`,cy:`50`,r:`20`,fill:e.fill,"stroke-width":e.strokeWidth,strokeMiterlimit:`10`},e.ptm(`circle`)),null,16,de)],16))],16)};var fe=j.extend({name:`skeleton`,style:`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`,classes:{root:function(e){var t=e.props;return[`p-skeleton p-component`,{"p-skeleton-circle":t.shape===`circle`,"p-skeleton-animation-none":t.animation===`none`}]}},inlineStyles:{root:{position:`relative`}}}),pe={name:`BaseSkeleton`,extends:M,props:{shape:{type:String,default:`rectangle`},size:{type:String,default:null},width:{type:String,default:`100%`},height:{type:String,default:`1rem`},borderRadius:{type:String,default:null},animation:{type:String,default:`wave`}},style:fe,provide:function(){return{$pcSkeleton:this,$parentInstance:this}}};function U(e){"@babel/helpers - typeof";return U=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},U(e)}function me(e,t,n){return(t=he(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function he(e){var t=ge(e,`string`);return U(t)==`symbol`?t:t+``}function ge(e,t){if(U(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(U(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var W={name:`Skeleton`,extends:pe,inheritAttrs:!1,computed:{containerStyle:function(){return this.size?{width:this.size,height:this.size,borderRadius:this.borderRadius}:{width:this.width,height:this.height,borderRadius:this.borderRadius}},dataP:function(){return I(me({},this.shape,this.shape))}}},_e=[`data-p`];W.render=function(e,t,r,i,a,o){return _(),x(`div`,n({class:e.cx(`root`),style:[e.sx(`root`),o.containerStyle],"aria-hidden":`true`},e.ptmi(`root`),{"data-p":o.dataP}),null,16,_e)};var ve=j.extend({name:`scrolltop`,style:`
    .p-scrolltop.p-button {
        position: fixed !important;
        inset-block-end: 20px;
        inset-inline-end: 20px;
    }

    .p-scrolltop-sticky.p-button {
        position: sticky !important;
        display: flex;
        margin-inline-start: auto;
    }

    .p-scrolltop-enter-from {
        opacity: 0;
    }

    .p-scrolltop-enter-active {
        transition: opacity 300ms;
    }

    .p-scrolltop-leave-to {
        opacity: 0;
    }

    .p-scrolltop-leave-active {
        transition: opacity 300ms;
    }
`,classes:{root:function(e){return[`p-scrolltop`,{"p-scrolltop-sticky":e.props.target!==`window`}]},icon:`p-scrolltop-icon`}}),G={name:`ScrollTop`,extends:{name:`BaseScrollTop`,extends:M,props:{target:{type:String,default:`window`},threshold:{type:Number,default:400},icon:{type:String,default:void 0},behavior:{type:String,default:`smooth`},buttonProps:{type:Object,default:function(){return{rounded:!0}}}},style:ve,provide:function(){return{$pcScrollTop:this,$parentInstance:this}}},inheritAttrs:!1,scrollListener:null,container:null,data:function(){return{visible:!1}},mounted:function(){this.target===`window`?this.bindDocumentScrollListener():this.target===`parent`&&this.bindParentScrollListener()},beforeUnmount:function(){this.target===`window`?this.unbindDocumentScrollListener():this.target===`parent`&&this.unbindParentScrollListener(),this.container&&(L.clear(this.container),this.overlay=null)},methods:{onClick:function(){(this.target===`window`?window:this.$el.parentElement).scroll({top:0,behavior:this.behavior})},checkVisibility:function(e){this.visible=e>this.threshold},bindParentScrollListener:function(){var e=this;this.scrollListener=function(){e.checkVisibility(e.$el.parentElement.scrollTop)},this.$el.parentElement.addEventListener(`scroll`,this.scrollListener)},bindDocumentScrollListener:function(){var e=this;this.scrollListener=function(){e.checkVisibility(A())},window.addEventListener(`scroll`,this.scrollListener)},unbindParentScrollListener:function(){this.scrollListener&&=(this.$el.parentElement.removeEventListener(`scroll`,this.scrollListener),null)},unbindDocumentScrollListener:function(){this.scrollListener&&=(window.removeEventListener(`scroll`,this.scrollListener),null)},onEnter:function(e){L.set(`overlay`,e,this.$primevue.config.zIndex.overlay)},onAfterLeave:function(e){L.clear(e)},containerRef:function(e){this.container=e?e.$el:void 0}},computed:{scrollTopAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.scrollTop:void 0}},components:{ChevronUpIcon:te,Button:w}};G.render=function(e,t,o,c,u,d){var f=r(`Button`);return _(),p(m,n({name:`p-scrolltop`,appear:``,onEnter:d.onEnter,onAfterLeave:d.onAfterLeave},e.ptm(`transition`)),{default:i(function(){return[u.visible?(_(),p(f,n({key:0,ref:d.containerRef,class:e.cx(`root`),onClick:d.onClick,"aria-label":d.scrollTopAriaLabel,unstyled:e.unstyled},e.buttonProps,{pt:e.ptm(`root`)}),{icon:i(function(t){return[l(e.$slots,`icon`,{class:a(e.cx(`icon`))},function(){return[(_(),p(s(e.icon?`span`:`ChevronUpIcon`),n({class:[e.cx(`icon`),e.icon,t.class]},e.ptm(`root`).icon,{"data-pc-section":`icon`}),null,16,[`class`]))]})]}),_:3},16,[`class`,`onClick`,`aria-label`,`unstyled`,`pt`])):b(``,!0)]}),_:3},16,[`onEnter`,`onAfterLeave`])};var ye=j.extend({name:`inplace`,style:`
    .p-inplace-display {
        display: inline-block;
        cursor: pointer;
        border: 1px solid transparent;
        padding: dt('inplace.padding');
        border-radius: dt('inplace.border.radius');
        transition:
            background dt('inplace.transition.duration'),
            color dt('inplace.transition.duration'),
            outline-color dt('inplace.transition.duration'),
            box-shadow dt('inplace.transition.duration');
        outline-color: transparent;
    }

    .p-inplace-display:not(.p-disabled):hover {
        background: dt('inplace.display.hover.background');
        color: dt('inplace.display.hover.color');
    }

    .p-inplace-display:focus-visible {
        box-shadow: dt('inplace.focus.ring.shadow');
        outline: dt('inplace.focus.ring.width') dt('inplace.focus.ring.style') dt('inplace.focus.ring.color');
        outline-offset: dt('inplace.focus.ring.offset');
    }

    .p-inplace-content {
        display: block;
    }
`,classes:{root:`p-inplace p-component`,display:function(e){return[`p-inplace-display`,{"p-disabled":e.props.disabled}]},content:`p-inplace-content`}}),K={name:`Inplace`,extends:{name:`BaseInplace`,extends:M,props:{active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},displayProps:{type:null,default:null}},style:ye,provide:function(){return{$pcInplace:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`open`,`close`,`update:active`],data:function(){return{d_active:this.active}},watch:{active:function(e){this.d_active=e}},methods:{open:function(e){this.disabled||(this.d_active=!0,this.$emit(`open`,e),this.$emit(`update:active`,!0))},close:function(e){var t=this;this.d_active=!1,this.$emit(`close`,e),this.$emit(`update:active`,!1),setTimeout(function(){t.$refs.display.focus()},0)}}};function q(e){"@babel/helpers - typeof";return q=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},q(e)}function J(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function Y(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?J(Object(n),!0).forEach(function(t){be(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):J(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function be(e,t,n){return(t=xe(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xe(e){var t=Se(e,`string`);return q(t)==`symbol`?t:t+``}function Se(e,t){if(q(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(q(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var Ce=[`tabindex`,`data-p-disabled`];K.render=function(e,t,r,i,a,o){return _(),x(`div`,n({class:e.cx(`root`),"aria-live":`polite`},e.ptmi(`root`)),[a.d_active?(_(),x(`div`,n({key:1,class:e.cx(`content`)},e.ptm(`content`)),[l(e.$slots,`content`,{closeCallback:o.close})],16)):(_(),x(`div`,n({key:0,ref:`display`,class:e.cx(`display`),tabindex:e.$attrs.tabindex||`0`,role:`button`,onClick:t[0]||=function(){return o.open&&o.open.apply(o,arguments)},onKeydown:t[1]||=h(function(){return o.open&&o.open.apply(o,arguments)},[`enter`]),"data-p-disabled":e.disabled},Y(Y({},e.displayProps),e.ptm(`display`))),[l(e.$slots,`display`)],16,Ce))],16)};var we=j.extend({name:`metergroup`,style:`
    .p-metergroup {
        display: flex;
        gap: dt('metergroup.gap');
    }

    .p-metergroup-meters {
        display: flex;
        background: dt('metergroup.meters.background');
        border-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-label-list {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style-type: none;
    }

    .p-metergroup-label {
        display: inline-flex;
        align-items: center;
        gap: dt('metergroup.label.gap');
    }

    .p-metergroup-label-marker {
        display: inline-flex;
        width: dt('metergroup.label.marker.size');
        height: dt('metergroup.label.marker.size');
        border-radius: 100%;
    }

    .p-metergroup-label-icon {
        font-size: dt('metergroup.label.icon.size');
        width: dt('metergroup.label.icon.size');
        height: dt('metergroup.label.icon.size');
    }

    .p-metergroup-horizontal {
        flex-direction: column;
    }

    .p-metergroup-label-list-horizontal {
        gap: dt('metergroup.label.list.horizontal.gap');
    }

    .p-metergroup-horizontal .p-metergroup-meters {
        height: dt('metergroup.meters.size');
    }

    .p-metergroup-horizontal .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-end-start-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-horizontal .p-metergroup-meter:last-of-type {
        border-start-end-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical {
        flex-direction: row;
    }

    .p-metergroup-label-list-vertical {
        flex-direction: column;
        gap: dt('metergroup.label.list.vertical.gap');
    }

    .p-metergroup-vertical .p-metergroup-meters {
        flex-direction: column;
        width: dt('metergroup.meters.size');
        height: 100%;
    }

    .p-metergroup-vertical .p-metergroup-label-list {
        align-items: flex-start;
    }

    .p-metergroup-vertical .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-start-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical .p-metergroup-meter:last-of-type {
        border-end-start-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }
`,classes:{root:function(e){var t=e.props;return[`p-metergroup p-component`,{"p-metergroup-horizontal":t.orientation===`horizontal`,"p-metergroup-vertical":t.orientation===`vertical`}]},meters:`p-metergroup-meters`,meter:`p-metergroup-meter`,labelList:function(e){var t=e.props;return[`p-metergroup-label-list`,{"p-metergroup-label-list-vertical":t.labelOrientation===`vertical`,"p-metergroup-label-list-horizontal":t.labelOrientation===`horizontal`}]},label:`p-metergroup-label`,labelIcon:`p-metergroup-label-icon`,labelMarker:`p-metergroup-label-marker`,labelText:`p-metergroup-label-text`}}),Te={name:`MeterGroup`,extends:M,props:{value:{type:Array,default:null},min:{type:Number,default:0},max:{type:Number,default:100},orientation:{type:String,default:`horizontal`},labelPosition:{type:String,default:`end`},labelOrientation:{type:String,default:`horizontal`}},style:we,provide:function(){return{$pcMeterGroup:this,$parentInstance:this}}};function X(e){"@babel/helpers - typeof";return X=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},X(e)}function Ee(e,t,n){return(t=De(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function De(e){var t=Oe(e,`string`);return X(t)==`symbol`?t:t+``}function Oe(e,t){if(X(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(X(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var Z={name:`MeterGroupLabel`,hostName:`MeterGroup`,extends:M,inheritAttrs:!1,inject:[`$pcMeterGroup`],props:{value:{type:Array,default:null},labelPosition:{type:String,default:`end`},labelOrientation:{type:String,default:`horizontal`}},computed:{dataP:function(){return I(Ee({},this.$pcMeterGroup.labelOrientation,this.$pcMeterGroup.labelOrientation))}}},ke=[`data-p`];Z.render=function(e,t,r,i,o,s){return _(),x(`ol`,n({class:e.cx(`labelList`),"data-p":s.dataP},e.ptm(`labelList`)),[(_(!0),x(v,null,c(r.value,function(t,r){return _(),x(`li`,n({key:r+`_label`,class:e.cx(`label`)},{ref_for:!0},e.ptm(`label`)),[l(e.$slots,`icon`,{value:t,class:a(e.cx(`labelIcon`))},function(){return[t.icon?(_(),x(`i`,n({key:0,class:[t.icon,e.cx(`labelIcon`)],style:{color:t.color}},{ref_for:!0},e.ptm(`labelIcon`)),null,16)):(_(),x(`span`,n({key:1,class:e.cx(`labelMarker`),style:{backgroundColor:t.color}},{ref_for:!0},e.ptm(`labelMarker`)),null,16))]}),g(`span`,n({class:e.cx(`labelText`)},{ref_for:!0},e.ptm(`labelText`)),f(t.label)+` (`+f(e.$parentInstance.percentValue(t.value))+`)`,17)],16)}),128))],16,ke)};function Q(e){"@babel/helpers - typeof";return Q=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Q(e)}function Ae(e,t,n){return(t=je(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function je(e){var t=Me(e,`string`);return Q(t)==`symbol`?t:t+``}function Me(e,t){if(Q(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(Q(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var $={name:`MeterGroup`,extends:Te,inheritAttrs:!1,methods:{getPTOptions:function(e,t,n){return this.ptm(e,{context:{value:t,index:n}})},percent:function(){var e=((arguments.length>0&&arguments[0]!==void 0?arguments[0]:0)-this.min)/(this.max-this.min)*100;return Math.max(0,Math.min(100,e))},roundedPercent:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return Math.round(this.percent(e))},percentValue:function(e){return this.roundedPercent(e)+`%`},meterCalculatedStyles:function(e){return{backgroundColor:e.color,width:this.orientation===`horizontal`&&this.percent(e.value)+`%`,height:this.orientation===`vertical`&&this.percent(e.value)+`%`}}},computed:{totalPercent:function(){return this.roundedPercent(this.value.reduce(function(e,t){return e+t.value},0))},percentages:function(){var e=0,t=[];return this.value.forEach(function(n){e+=n.value,t.push(e)}),t},dataP:function(){return I(Ae({},this.orientation,this.orientation))}},components:{MeterGroupLabel:Z}},Ne=[`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`data-p`],Pe=[`data-p`],Fe=[`data-p`];$.render=function(e,i,o,s,u,d){var f=r(`MeterGroupLabel`);return _(),x(`div`,n({class:e.cx(`root`),role:`meter`,"aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":d.totalPercent,"data-p":d.dataP},e.ptmi(`root`)),[e.labelPosition===`start`?l(e.$slots,`label`,{key:0,value:e.value,totalPercent:d.totalPercent,percentages:d.percentages},function(){return[t(f,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,[`value`,`labelPosition`,`labelOrientation`,`unstyled`,`pt`])]}):b(``,!0),l(e.$slots,`start`,{value:e.value,totalPercent:d.totalPercent,percentages:d.percentages}),g(`div`,n({class:e.cx(`meters`),"data-p":d.dataP},e.ptm(`meters`)),[(_(!0),x(v,null,c(e.value,function(t,r){return l(e.$slots,`meter`,{key:r,value:t,index:r,class:a(e.cx(`meter`)),orientation:e.orientation,size:d.percentValue(t.value),totalPercent:d.totalPercent},function(){return[d.roundedPercent(t.value)?(_(),x(`span`,n({key:0,class:e.cx(`meter`),style:d.meterCalculatedStyles(t),"data-p":d.dataP},{ref_for:!0},d.getPTOptions(`meter`,t,r)),null,16,Fe)):b(``,!0)]})}),128))],16,Pe),l(e.$slots,`end`,{value:e.value,totalPercent:d.totalPercent,percentages:d.percentages}),e.labelPosition===`end`?l(e.$slots,`label`,{key:1,value:e.value,totalPercent:d.totalPercent,percentages:d.percentages},function(){return[t(f,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,[`value`,`labelPosition`,`labelOrientation`,`unstyled`,`pt`])]}):b(``,!0)],16,Ne)};var Ie=j.extend({name:`blockui`,style:`
    .p-blockui {
        position: relative;
    }

    .p-blockui-mask {
        border-radius: dt('blockui.border.radius');
    }

    .p-blockui-mask.p-overlay-mask {
        position: absolute;
    }

    .p-blockui-mask-document.p-overlay-mask {
        position: fixed;
    }
`,classes:{root:`p-blockui`}}),Le={name:`BlockUI`,extends:{name:`BaseBlockUI`,extends:M,props:{blocked:{type:Boolean,default:!1},fullScreen:{type:Boolean,default:!1},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0}},style:Ie,provide:function(){return{$pcBlockUI:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`block`,`unblock`],mask:null,data:function(){return{isBlocked:!1}},watch:{blocked:function(e){e===!0?this.block():this.unblock()}},mounted:function(){this.blocked&&this.block()},methods:{block:function(){var e=`p-blockui-mask p-overlay-mask p-overlay-mask-enter-active`;this.fullScreen?(e+=` p-blockui-mask-document`,this.mask=D(`div`,{style:{position:`fixed`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),document.body.appendChild(this.mask),ae(),document.activeElement.blur()):(this.mask=D(`div`,{style:{position:`absolute`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),this.$refs.container.appendChild(this.mask)),this.autoZIndex&&L.set(`modal`,this.mask,this.baseZIndex||this.$primevue.config.zIndex.modal),this.isBlocked=!0,this.$emit(`block`)},unblock:function(){var e=this;if(this.mask){!this.isUnstyled&&O(this.mask,`p-overlay-mask-leave-active`);var t=function(){clearTimeout(n),e.mask.removeEventListener(`animationend`,t),e.mask.removeEventListener(`webkitAnimationEnd`,t)},n=setTimeout(function(){e.removeMask()},300);k(this.mask)>0&&(this.mask.addEventListener(`animationend`,t),this.mask.addEventListener(`webkitAnimationEnd`,t))}else this.removeMask()},removeMask:function(){if(L.clear(this.mask),this.fullScreen)document.body.removeChild(this.mask),ie();else{var e;(e=this.$refs.container)==null||e.removeChild(this.mask)}this.isBlocked=!1,this.$emit(`unblock`)}}},Re=[`aria-busy`];Le.render=function(e,t,r,i,a,o){return _(),x(`div`,n({ref:`container`,class:e.cx(`root`),"aria-busy":a.isBlocked},e.ptmi(`root`)),[l(e.$slots,`default`)],16,Re)};var ze={class:`grid`},Be={class:`card md-6`},Ve={class:`wrap center`},He={class:`wrap center gap-top`},Ue={class:`card md-6`},We={class:`wrap center`},Ge={class:`card md-6`},Ke={class:`wrap`},qe={class:`wrap gap-top`},Je={class:`card md-6`},Ye={class:`wrap`},Xe={class:`card md-6`},Ze={class:`stack`},Qe={class:`card md-6`},$e={class:`wrap center between`},et={class:`card`},tt={class:`meter-cards`},nt={class:`muted small`},rt={class:`mono`},it={class:`card md-6`},at={class:`card-header`},ot={key:0,class:`skel`},st={class:`skel-row`},ct={class:`grow`},lt={class:`skel-row between`},ut={key:1,class:`skel`},dt={class:`skel-row`},ft={class:`grow`},pt=[`src`],mt={class:`skel-row between`},ht={class:`card md-6`},gt={class:`wrap`},_t={key:0,class:`block-msg`},vt={class:`card md-6`},yt={class:`inplace-display`},bt={class:`inplace-edit`},xt=[`src`],St={class:`card md-6`},Ct=ce({__name:`Misc`,setup(n){let r=se.slice(0,5).map(e=>e.name),s=o(20),l;e(()=>{l=setInterval(()=>s.value=s.value>=100?0:s.value+Math.round(Math.random()*12)+4,900)}),ee(()=>clearInterval(l));let m=o([`Design`,`Vue`,`TypeScript`,`Analytics`]),h=e=>m.value=m.value.filter(t=>t!==e),D=o([{label:`Apps`,value:16,color:`var(--p-primary-color)`,icon:`pi pi-th-large`},{label:`Messages`,value:8,color:`rgb(14, 165, 233)`,icon:`pi pi-envelope`},{label:`Media`,value:24,color:`rgb(245, 158, 11)`,icon:`pi pi-image`},{label:`System`,value:10,color:`rgb(16, 185, 129)`,icon:`pi pi-cog`}]),O=o(!1),k=o(!0),A=o(`Quarterly planning`);return(e,n)=>(_(),x(`div`,null,[n[29]||=g(`div`,{class:`page-header`},[g(`div`,null,[g(`h1`,null,`Misc`),g(`p`,null,`Badges, avatars, tags, progress, loading states and more.`)])],-1),g(`div`,ze,[g(`section`,Be,[n[8]||=g(`div`,{class:`card-title`},`Badge`,-1),g(`div`,Ve,[t(y(C),{value:`2`}),t(y(C),{value:`8`,severity:`secondary`}),t(y(C),{value:`12`,severity:`success`}),t(y(C),{value:`4`,severity:`info`}),t(y(C),{value:`9+`,severity:`warn`}),t(y(C),{value:`New`,severity:`danger`}),t(y(C),{value:`Pro`,severity:`contrast`})]),g(`div`,He,[t(y(T),{value:`4`,severity:`danger`},{default:i(()=>[...n[5]||=[g(`i`,{class:`pi pi-bell big-icon`},null,-1)]]),_:1}),t(y(T),{value:`12`},{default:i(()=>[...n[6]||=[g(`i`,{class:`pi pi-envelope big-icon`},null,-1)]]),_:1}),t(y(T),{severity:`success`},{default:i(()=>[...n[7]||=[g(`i`,{class:`pi pi-calendar big-icon`},null,-1)]]),_:1}),t(y(w),{label:`Inbox`,icon:`pi pi-inbox`,badge:`5`,"badge-severity":`contrast`,outlined:``}),t(y(C),{value:`Large`,size:`large`}),t(y(C),{value:`XL`,size:`xlarge`,severity:`warn`})])]),g(`section`,Ue,[n[9]||=g(`div`,{class:`card-title`},`Avatar`,-1),g(`div`,We,[t(y(E),{label:`AM`,size:`large`,shape:`circle`,class:`primary-avatar`}),t(y(E),{icon:`pi pi-user`,size:`large`,shape:`circle`}),t(y(E),{label:`K`,size:`xlarge`,class:`primary-avatar`}),t(y(E),{icon:`pi pi-star`,size:`xlarge`,shape:`circle`,class:`amber-avatar`}),t(y(T),{value:`3`,severity:`danger`},{default:i(()=>[t(y(E),{label:`LH`,size:`large`,class:`primary-avatar`})]),_:1})]),n[10]||=g(`div`,{class:`card-title second`},`AvatarGroup`,-1),t(y(V),null,{default:i(()=>[(_(!0),x(v,null,c(y(r),e=>(_(),p(y(E),{key:e,label:y(z)(e),shape:`circle`,size:`large`,style:d(y(B)(e)),class:`ring`},null,8,[`label`,`style`]))),128)),t(y(E),{label:`+8`,shape:`circle`,size:`large`,class:`ring more`})]),_:1})]),g(`section`,Ge,[n[11]||=g(`div`,{class:`card-title`},`Tag`,-1),g(`div`,Ke,[t(y(P),{value:`Primary`}),t(y(P),{value:`Secondary`,severity:`secondary`}),t(y(P),{value:`Success`,severity:`success`}),t(y(P),{value:`Info`,severity:`info`}),t(y(P),{value:`Warn`,severity:`warn`}),t(y(P),{value:`Danger`,severity:`danger`}),t(y(P),{value:`Contrast`,severity:`contrast`})]),g(`div`,qe,[t(y(P),{value:`Rounded`,rounded:``}),t(y(P),{icon:`pi pi-check`,value:`With icon`,severity:`success`}),t(y(P),{icon:`pi pi-exclamation-triangle`,value:`Attention`,severity:`warn`,rounded:``}),t(y(P),{icon:`pi pi-user`,severity:`info`})])]),g(`section`,Je,[n[12]||=g(`div`,{class:`card-title`},`Chip`,-1),g(`div`,Ye,[(_(!0),x(v,null,c(m.value,e=>(_(),p(y(N),{key:e,label:e,removable:``,onRemove:t=>h(e)},null,8,[`label`,`onRemove`]))),128)),t(y(N),{label:`Mail`,icon:`pi pi-envelope`}),t(y(N),{label:y(r)[0],class:`person-chip`},{default:i(()=>[g(`span`,{class:`initials tiny`,style:d(y(B)(y(r)[0]))},f(y(z)(y(r)[0])),5),g(`span`,null,f(y(r)[0]),1)]),_:1},8,[`label`]),m.value.length<4?(_(),p(y(w),{key:0,label:`Reset`,text:``,size:`small`,onClick:n[0]||=e=>m.value=[`Design`,`Vue`,`TypeScript`,`Analytics`]})):b(``,!0)])]),g(`section`,Xe,[n[14]||=g(`div`,{class:`card-title`},`ProgressBar`,-1),g(`div`,Ze,[t(y(F),{value:s.value},null,8,[`value`]),t(y(F),{value:64,"show-value":!1,class:`thin`}),t(y(F),{mode:`indeterminate`,class:`thin`}),t(y(F),{value:38},{default:i(()=>[...n[13]||=[u(f(38)+`/100 tasks`,-1)]]),_:1})])]),g(`section`,Qe,[n[16]||=g(`div`,{class:`card-title`},`ProgressSpinner & Knob`,-1),g(`div`,$e,[t(y(H),{style:{width:`48px`,height:`48px`},"stroke-width":`6`,"aria-label":`Loading`}),t(y(H),{style:{width:`48px`,height:`48px`},"stroke-width":`3`,"animation-duration":`.6s`,"aria-label":`Loading fast`}),n[15]||=g(`i`,{class:`pi pi-spin pi-spinner big-icon accent`,"aria-hidden":`true`},null,-1),t(y(oe),{"model-value":72,readonly:``,size:80,"value-template":`{value}%`})])]),g(`section`,et,[n[17]||=g(`div`,{class:`card-title`},`MeterGroup`,-1),t(y($),{value:D.value,"label-position":`end`},null,8,[`value`]),t(y($),{value:D.value,class:`vertical-meter`,orientation:`horizontal`},{label:i(({value:e})=>[g(`div`,tt,[(_(!0),x(v,null,c(e,e=>(_(),x(`div`,{key:e.label,class:`meter-card`},[g(`span`,{class:`dot`,style:d({background:e.color})},[g(`i`,{class:a(e.icon)},null,2)],4),g(`div`,null,[g(`div`,nt,f(e.label),1),g(`strong`,rt,f(e.value)+` GB`,1)])]))),128))])]),_:1},8,[`value`])]),g(`section`,it,[g(`div`,at,[n[18]||=g(`div`,{class:`card-title`},`Skeleton`,-1),t(y(w),{label:k.value?`Show content`:`Show loading`,text:``,size:`small`,onClick:n[1]||=e=>k.value=!k.value},null,8,[`label`])]),k.value?(_(),x(`div`,ot,[g(`div`,st,[t(y(W),{shape:`circle`,size:`3.5rem`}),g(`div`,ct,[t(y(W),{width:`60%`,class:`mb`}),t(y(W),{width:`40%`})])]),t(y(W),{height:`8rem`,class:`mb`}),g(`div`,lt,[t(y(W),{width:`5rem`,height:`2.2rem`}),t(y(W),{width:`5rem`,height:`2.2rem`})])])):(_(),x(`div`,ut,[g(`div`,dt,[g(`span`,{class:`initials big`,style:d(y(B)(y(r)[1]))},f(y(z)(y(r)[1])),5),g(`div`,ft,[g(`strong`,null,f(y(r)[1]),1),n[19]||=g(`div`,{class:`muted small`},`Posted 2 hours ago`,-1)])]),g(`img`,{src:y(S)(`images/uikit/forest.svg`),alt:`Forest illustration`,class:`skel-img`},null,8,pt),g(`div`,mt,[t(y(w),{label:`Like`,icon:`pi pi-heart`,outlined:``,size:`small`}),t(y(w),{label:`Share`,icon:`pi pi-share-alt`,text:``,size:`small`})])]))]),g(`section`,ht,[n[22]||=g(`div`,{class:`card-title`},`BlockUI`,-1),g(`div`,gt,[t(y(w),{label:`Block`,icon:`pi pi-lock`,disabled:O.value,onClick:n[2]||=e=>O.value=!0},null,8,[`disabled`]),t(y(w),{label:`Unblock`,icon:`pi pi-lock-open`,severity:`secondary`,disabled:!O.value,onClick:n[3]||=e=>O.value=!1},null,8,[`disabled`])]),t(y(Le),{blocked:O.value,class:`block-area`},{default:i(()=>[n[21]||=g(`p`,{class:`para`},` While a save is in progress you can block a region so nobody edits it twice. The overlay uses the theme’s mask color and traps clicks until the work is done. `,-1),t(y(R),{placeholder:`Try typing while blocked`,fluid:``}),O.value?(_(),x(`div`,_t,[...n[20]||=[g(`i`,{class:`pi pi-spin pi-spinner`},null,-1),u(` Saving…`,-1)]])):b(``,!0)]),_:1},8,[`blocked`])]),g(`section`,vt,[n[25]||=g(`div`,{class:`card-title`},`Inplace`,-1),n[26]||=g(`p`,{class:`muted small desc`},`Click the title to edit it in place.`,-1),t(y(K),null,{display:i(()=>[g(`span`,yt,[n[23]||=g(`i`,{class:`pi pi-pencil`},null,-1),u(` `+f(A.value),1)])]),content:i(({closeCallback:e})=>[g(`div`,bt,[t(y(R),{modelValue:A.value,"onUpdate:modelValue":n[4]||=e=>A.value=e,autofocus:``,"aria-label":`Title`},null,8,[`modelValue`]),t(y(w),{icon:`pi pi-check`,"aria-label":`Done`,onClick:e},null,8,[`onClick`])])]),_:1}),t(y(re)),t(y(K),null,{display:i(()=>[...n[24]||=[g(`span`,{class:`inplace-display`},[g(`i`,{class:`pi pi-image`}),u(` Show image`)],-1)]]),content:i(()=>[g(`img`,{src:y(S)(`images/uikit/canyon.svg`),alt:`Canyon illustration`,class:`inplace-img`},null,8,xt)]),_:1})]),g(`section`,St,[n[27]||=g(`div`,{class:`card-title`},`ScrollTop`,-1),n[28]||=g(`p`,{class:`muted small desc`},`Scroll inside the panel; a button appears to jump back up. A page-level one shows after you scroll this page.`,-1),t(y(ne),{style:{width:`100%`,height:`12rem`}},{default:i(()=>[(_(),x(v,null,c(8,e=>g(`p`,{key:e,class:`para`},` Section `+f(e)+`. Long guides and policies are easier to read with a quick way back to the top, especially on phones. `,1)),64)),t(y(G),{target:`parent`,threshold:100,icon:`pi pi-arrow-up`})]),_:1})])]),t(y(G))]))}},[[`__scopeId`,`data-v-ca624bfd`]]);export{Ct as default};