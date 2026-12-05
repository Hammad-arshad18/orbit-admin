import{D as e,F as t,H as n,J as r,L as i,P as a,Z as o,_ as s,g as c,j as l,v as u,y as d}from"./vue-6atPmHqC.js";import{B as f,St as p,at as m,r as h,t as g}from"./basecomponent-WWhiyXT9.js";import{t as _}from"./classnames-CRHlWn3X.js";var v=h.extend({name:`stepper`,style:`
    .p-steplist {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 0;
        padding: 0;
        list-style-type: none;
        overflow-x: auto;
    }

    .p-step {
        position: relative;
        display: flex;
        flex: 1 1 auto;
        align-items: center;
        gap: dt('stepper.step.gap');
        padding: dt('stepper.step.padding');
    }

    .p-step:last-of-type {
        flex: initial;
    }

    .p-step-header {
        border: 0 none;
        display: inline-flex;
        align-items: center;
        text-decoration: none;
        cursor: pointer;
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration');
        border-radius: dt('stepper.step.header.border.radius');
        outline-color: transparent;
        background: transparent;
        padding: dt('stepper.step.header.padding');
        gap: dt('stepper.step.header.gap');
    }

    .p-step-header:focus-visible {
        box-shadow: dt('stepper.step.header.focus.ring.shadow');
        outline: dt('stepper.step.header.focus.ring.width') dt('stepper.step.header.focus.ring.style') dt('stepper.step.header.focus.ring.color');
        outline-offset: dt('stepper.step.header.focus.ring.offset');
    }

    .p-stepper.p-stepper-readonly .p-step {
        cursor: auto;
    }

    .p-step-title {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        color: dt('stepper.step.title.color');
        font-weight: dt('stepper.step.title.font.weight');
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration');
    }

    .p-step-number {
        display: flex;
        align-items: center;
        justify-content: center;
        color: dt('stepper.step.number.color');
        border: 2px solid dt('stepper.step.number.border.color');
        background: dt('stepper.step.number.background');
        min-width: dt('stepper.step.number.size');
        height: dt('stepper.step.number.size');
        line-height: dt('stepper.step.number.size');
        font-size: dt('stepper.step.number.font.size');
        z-index: 1;
        border-radius: dt('stepper.step.number.border.radius');
        position: relative;
        font-weight: dt('stepper.step.number.font.weight');
    }

    .p-step-number::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('stepper.step.number.border.radius');
        box-shadow: dt('stepper.step.number.shadow');
    }

    .p-step-active .p-step-header {
        cursor: default;
    }

    .p-step-active .p-step-number {
        background: dt('stepper.step.number.active.background');
        border-color: dt('stepper.step.number.active.border.color');
        color: dt('stepper.step.number.active.color');
    }

    .p-step-active .p-step-title {
        color: dt('stepper.step.title.active.color');
    }

    .p-step:not(.p-disabled):focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: dt('focus.ring.offset');
    }

    .p-step:has(~ .p-step-active) .p-stepper-separator {
        background: dt('stepper.separator.active.background');
    }

    .p-stepper-separator {
        flex: 1 1 0;
        background: dt('stepper.separator.background');
        width: 100%;
        height: dt('stepper.separator.size');
        transition:
            background dt('stepper.transition.duration'),
            color dt('stepper.transition.duration'),
            border-color dt('stepper.transition.duration'),
            box-shadow dt('stepper.transition.duration'),
            outline-color dt('stepper.transition.duration');
    }

    .p-steppanels {
        padding: dt('stepper.steppanels.padding');
    }

    .p-steppanel {
        background: dt('stepper.steppanel.background');
        color: dt('stepper.steppanel.color');
    }

    .p-stepper:has(.p-stepitem) {
        display: flex;
        flex-direction: column;
    }

    .p-stepitem {
        display: flex;
        flex-direction: column;
        flex: initial;
    }

    .p-stepitem.p-stepitem-active {
        flex: 1 1 auto;
    }

    .p-stepitem .p-step {
        flex: initial;
    }
    
    .p-stepitem .p-steppanel {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-stepitem .p-steppanel-content-wrapper {
        display: flex;
        flex: 1 1 auto;
        min-height: 0;
    }
    .p-stepitem .p-steppanel-content {
        width: 100%;
        padding: dt('stepper.steppanel.padding');
        margin-inline-start: 1rem;
    }

    .p-stepitem .p-stepper-separator {
        flex: 0 0 auto;
        width: dt('stepper.separator.size');
        height: auto;
        margin: dt('stepper.separator.margin');
        position: relative;
        left: calc(-1 * dt('stepper.separator.size'));
    }

    .p-stepitem .p-stepper-separator:dir(rtl) {
        left: calc(-9 * dt('stepper.separator.size'));
    }

    .p-stepitem:has(~ .p-stepitem-active) .p-stepper-separator {
        background: dt('stepper.separator.active.background');
    }

    .p-stepitem:last-of-type .p-steppanel {
        padding-inline-start: dt('stepper.step.number.size');
    }
`,classes:{root:function(e){return[`p-stepper p-component`,{"p-readonly":e.props.linear}]},separator:`p-stepper-separator`}}),y={name:`Stepper`,extends:{name:`BaseStepper`,extends:g,props:{value:{type:[String,Number],default:void 0},linear:{type:Boolean,default:!1}},style:v,provide:function(){return{$pcStepper:this,$parentInstance:this,$pcStepItem:null}}},inheritAttrs:!1,emits:[`update:value`],data:function(){return{d_value:this.value}},watch:{value:function(e){this.d_value=e}},methods:{updateValue:function(e){this.d_value!==e&&(this.d_value=e,this.$emit(`update:value`,e))},isStepActive:function(e){return this.d_value===e},isStepDisabled:function(){return this.linear}}};y.render=function(t,n,r,i,o,s){return l(),d(`div`,e({class:t.cx(`root`),role:`tablist`},t.ptmi(`root`)),[t.$slots.start?a(t.$slots,`start`,{key:0}):u(``,!0),a(t.$slots,`default`),t.$slots.end?a(t.$slots,`end`,{key:1}):u(``,!0)],16)};var b=h.extend({name:`steplist`,classes:{root:`p-steplist`}}),x={name:`StepList`,extends:{name:`BaseStepList`,extends:g,style:b,provide:function(){return{$pcStepList:this,$parentInstance:this}}},inheritAttrs:!1};x.render=function(t,n,r,i,o,s){return l(),d(`div`,e({class:t.cx(`root`)},t.ptmi(`root`)),[a(t.$slots,`default`)],16)};var S=h.extend({name:`step`,classes:{root:function(e){var t=e.instance;return[`p-step`,{"p-step-active":t.active,"p-disabled":t.isStepDisabled}]},header:`p-step-header`,number:`p-step-number`,title:`p-step-title`}}),C={name:`StepperSeparator`,hostName:`Stepper`,extends:g,inject:{$pcStepper:{default:null}}};C.render=function(t,n,r,i,a,o){return l(),d(`span`,e({class:t.cx(`separator`)},t.ptmo(o.$pcStepper.pt,`separator`)),null,16)};var w={name:`Step`,extends:{name:`BaseStep`,extends:g,props:{value:{type:[String,Number],default:void 0},disabled:{type:Boolean,default:!1},asChild:{type:Boolean,default:!1},as:{type:[String,Object],default:`DIV`}},style:S,provide:function(){return{$pcStep:this,$parentInstance:this}}},inheritAttrs:!1,inject:{$pcStepper:{default:null},$pcStepList:{default:null},$pcStepItem:{default:null}},data:function(){return{isSeparatorVisible:!1,isCompleted:!1}},mounted:function(){this.updateState()},updated:function(){this.updateState()},methods:{updateState:function(){if(this.$el&&this.$pcStepList){var e=p(this.$el,f(this.$pcStepper.$el,`[data-pc-name="step"]`)),t=p(m(this.$pcStepper.$el,`[data-pc-name="step"][data-p-active="true"]`),f(this.$pcStepper.$el,`[data-pc-name="step"]`)),n=f(this.$pcStepper.$el,`[data-pc-name="step"]`).length;this.isSeparatorVisible=e!==n-1,this.isCompleted=e<t}},getPTOptions:function(e){return(e===`root`?this.ptmi:this.ptm)(e,{context:{active:this.active,disabled:this.isStepDisabled}})},onStepClick:function(){this.$pcStepper.updateValue(this.activeValue)}},computed:{active:function(){return this.$pcStepper.isStepActive(this.activeValue)},activeValue:function(){return this.$pcStepItem?this.$pcStepItem?.value:this.value},isStepDisabled:function(){return!this.active&&(this.$pcStepper.isStepDisabled()||this.disabled)},id:function(){return`${this.$pcStepper?.$id}_step_${this.activeValue}`},ariaControls:function(){return`${this.$pcStepper?.$id}_steppanel_${this.activeValue}`},a11yAttrs:function(){return{root:{role:`presentation`,"aria-current":this.active?`step`:void 0,"data-pc-name":`step`,"data-pc-section":`root`,"data-p-disabled":this.isStepDisabled,"data-p-active":this.active},header:{id:this.id,role:`tab`,taindex:this.disabled?-1:void 0,"aria-controls":this.ariaControls,"data-pc-section":`header`,disabled:this.isStepDisabled,onClick:this.onStepClick}}},dataP:function(){return _({disabled:this.isStepDisabled,readonly:this.$pcStepper.linear,active:this.active,completed:this.isCompleted,vertical:this.$pcStepItem!=null})}},components:{StepperSeparator:C}},T=[`id`,`tabindex`,`aria-controls`,`disabled`,`data-p`],E=[`data-p`],D=[`data-p`];w.render=function(d,f,p,m,h,g){var _=t(`StepperSeparator`);return d.asChild?a(d.$slots,`default`,{key:1,class:r(d.cx(`root`)),active:g.active,value:d.value,a11yAttrs:g.a11yAttrs,activateCallback:g.onStepClick}):(l(),s(i(d.as),e({key:0,class:d.cx(`root`),"aria-current":g.active?`step`:void 0,role:`presentation`,"data-p-active":g.active,"data-p-disabled":g.isStepDisabled,"data-p":g.dataP},g.getPTOptions(`root`)),{default:n(function(){return[c(`button`,e({id:g.id,class:d.cx(`header`),role:`tab`,type:`button`,tabindex:g.isStepDisabled?-1:void 0,"aria-controls":g.ariaControls,disabled:g.isStepDisabled,onClick:f[0]||=function(){return g.onStepClick&&g.onStepClick.apply(g,arguments)},"data-p":g.dataP},g.getPTOptions(`header`)),[c(`span`,e({class:d.cx(`number`),"data-p":g.dataP},g.getPTOptions(`number`)),o(g.activeValue),17,E),c(`span`,e({class:d.cx(`title`),"data-p":g.dataP},g.getPTOptions(`title`)),[a(d.$slots,`default`)],16,D)],16,T),h.isSeparatorVisible?(l(),s(_,{key:0,"data-p":g.dataP},null,8,[`data-p`])):u(``,!0)]}),_:3},16,[`class`,`aria-current`,`data-p-active`,`data-p-disabled`,`data-p`]))};export{x as n,y as r,w as t};