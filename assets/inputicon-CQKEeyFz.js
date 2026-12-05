import{D as e,P as t,j as n,y as r}from"./vue-6atPmHqC.js";import{r as i,t as a}from"./basecomponent-WWhiyXT9.js";var o=i.extend({name:`iconfield`,style:`
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`,classes:{root:`p-iconfield`}}),s={name:`IconField`,extends:{name:`BaseIconField`,extends:a,style:o,provide:function(){return{$pcIconField:this,$parentInstance:this}}},inheritAttrs:!1};s.render=function(i,a,o,s,c,l){return n(),r(`div`,e({class:i.cx(`root`)},i.ptmi(`root`)),[t(i.$slots,`default`)],16)};var c=i.extend({name:`inputicon`,classes:{root:`p-inputicon`}}),l={name:`InputIcon`,extends:{name:`BaseInputIcon`,extends:a,style:c,props:{class:null},provide:function(){return{$pcInputIcon:this,$parentInstance:this}}},inheritAttrs:!1,computed:{containerClass:function(){return[this.cx(`root`),this.class]}}};l.render=function(i,a,o,s,c,l){return n(),r(`span`,e({class:l.containerClass},i.ptmi(`root`),{"aria-hidden":`true`}),[t(i.$slots,`default`)],16)};export{s as n,l as t};