import{n as e}from"./button-DsgIoLeT.js";import{r as t}from"./basecomponent-WWhiyXT9.js";import{C as n,D as r,F as i,P as a,j as o,y as s}from"./vue-6atPmHqC.js";var c=t.extend({name:`overlaybadge`,style:`
    .p-overlaybadge {
        position: relative;
    }

    .p-overlaybadge .p-badge {
        position: absolute;
        inset-block-start: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
        outline-width: dt('overlaybadge.outline.width');
        outline-style: solid;
        outline-color: dt('overlaybadge.outline.color');
    }

    .p-overlaybadge .p-badge:dir(rtl) {
        transform: translate(-50%, -50%);
    }
`,classes:{root:`p-overlaybadge`}}),l={name:`OverlayBadge`,extends:{name:`OverlayBadge`,extends:e,style:c,provide:function(){return{$pcOverlayBadge:this,$parentInstance:this}}},inheritAttrs:!1,components:{Badge:e}};l.render=function(e,t,c,l,u,d){var f=i(`Badge`);return o(),s(`div`,r({class:e.cx(`root`)},e.ptmi(`root`)),[a(e.$slots,`default`),n(f,r(e.$props,{pt:e.ptm(`pcBadge`)}),null,16,[`pt`])],16)};export{l as t};