import{C as e,D as t,F as n,H as r,K as i,L as a,N as o,T as s,X as c,Y as l,Z as u,_ as d,g as f,h as p,j as m,p as h,q as g,v as _,y as v}from"./vue-6atPmHqC.js";import{t as y}from"./tree-Ce9F1Spc.js";import{H as b,r as x,t as S}from"./basecomponent-WWhiyXT9.js";import{t as C}from"./chevrondown-BN9cNe2R.js";import{t as w}from"./chevronup-CQ-6Y_Tj.js";import{t as T}from"./button-DsgIoLeT.js";import{t as E}from"./avatar-C-bzG-fx.js";import{i as D,s as O}from"./uikit-lf-VYYoA.js";import{i as k,t as A}from"./format-Dk8hrWJm.js";import{t as j}from"./_plugin-vue_export-helper-BDNMzG2s.js";var M=x.extend({name:`organizationchart`,style:`
    .p-organizationchart-table {
        border-spacing: 0;
        border-collapse: separate;
        margin: 0 auto;
    }

    .p-organizationchart-table > tbody > tr > td {
        text-align: center;
        vertical-align: top;
        padding: 0 dt('organizationchart.gutter');
    }

    .p-organizationchart-node {
        display: inline-block;
        position: relative;
        border: 1px solid dt('organizationchart.node.border.color');
        background: dt('organizationchart.node.background');
        color: dt('organizationchart.node.color');
        padding: dt('organizationchart.node.padding');
        border-radius: dt('organizationchart.node.border.radius');
        transition:
            background dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node:has(.p-organizationchart-node-toggle-button) {
        padding: dt('organizationchart.node.toggleable.padding');
    }

    .p-organizationchart-node.p-organizationchart-node-selectable:not(.p-organizationchart-node-selected):hover {
        background: dt('organizationchart.node.hover.background');
        color: dt('organizationchart.node.hover.color');
    }

    .p-organizationchart-node-selected {
        background: dt('organizationchart.node.selected.background');
        color: dt('organizationchart.node.selected.color');
    }

    .p-organizationchart-node-toggle-button {
        position: absolute;
        inset-block-end: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        margin-inline-start: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        z-index: 2;
        inset-inline-start: 50%;
        user-select: none;
        cursor: pointer;
        width: dt('organizationchart.node.toggle.button.size');
        height: dt('organizationchart.node.toggle.button.size');
        text-decoration: none;
        background: dt('organizationchart.node.toggle.button.background');
        color: dt('organizationchart.node.toggle.button.color');
        border-radius: dt('organizationchart.node.toggle.button.border.radius');
        border: 1px solid dt('organizationchart.node.toggle.button.border.color');
        display: inline-flex;
        justify-content: center;
        align-items: center;
        outline-color: transparent;
        transition:
            background dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            outline-color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node-toggle-button:hover {
        background: dt('organizationchart.node.toggle.button.hover.background');
        color: dt('organizationchart.node.toggle.button.hover.color');
    }

    .p-organizationchart-node-toggle-button:focus-visible {
        box-shadow: dt('organizationchart.node.toggle.button.focus.ring.shadow');
        outline: dt('organizationchart.node.toggle.button.focus.ring.width') dt('organizationchart.node.toggle.button.focus.ring.style') dt('organizationchart.node.toggle.button.focus.ring.color');
        outline-offset: dt('organizationchart.node.toggle.button.focus.ring.offset');
    }

    .p-organizationchart-node-toggle-button-icon {
        position: relative;
        inset-block-start: 1px;
    }

    .p-organizationchart-connector-down {
        margin: 0 auto;
        height: dt('organizationchart.connector.height');
        width: 1px;
        background: dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-right {
        border-radius: 0;
    }

    .p-organizationchart-connector-left {
        border-radius: 0;
        border-inline-end: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-top {
        border-block-start: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-node-selectable {
        cursor: pointer;
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-left) {
        border-inline-end: 0 none;
    }

    .p-organizationchart-connectors :nth-last-child(1 of .p-organizationchart-connector-left) {
        border-start-end-radius: dt('organizationchart.connector.border.radius');
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-right) {
        border-inline-start: 1px solid dt('organizationchart.connector.color');
        border-start-start-radius: dt('organizationchart.connector.border.radius');
    }
`,classes:{root:`p-organizationchart p-component`,table:`p-organizationchart-table`,node:function(e){var t=e.instance;return[`p-organizationchart-node`,{"p-organizationchart-node-selectable":t.selectable,"p-organizationchart-node-selected":t.selected}]},nodeToggleButton:function(e){return[`p-organizationchart-node-toggle-button`,{"p-disabled":!e.instance.selectable}]},nodeToggleButtonIcon:`p-organizationchart-node-toggle-button-icon`,connectors:`p-organizationchart-connectors`,connectorDown:`p-organizationchart-connector-down`,connectorLeft:function(e){return[`p-organizationchart-connector-left`,{"p-organizationchart-connector-top":e.index!==0}]},connectorRight:function(e){var t=e.props;return[`p-organizationchart-connector-right`,{"p-organizationchart-connector-top":e.index!==t.node.children.length-1}]},nodeChildren:`p-organizationchart-node-children`}}),N={name:`BaseOrganizationChart`,extends:S,props:{value:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null}},style:M,provide:function(){return{$pcOrganizationChart:this,$parentInstance:this}}},P={name:`OrganizationChartNode`,hostName:`OrganizationChart`,extends:S,emits:[`node-click`,`node-toggle`],props:{node:{type:null,default:null},templates:{type:null,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null}},methods:{getPTOptions:function(e){return this.ptm(e,{context:{expanded:this.expanded,selectable:this.selectable,selected:this.selected,toggleable:this.toggleable,active:this.selected}})},getNodeOptions:function(e,t){return this.ptm(t,{context:{lineTop:e}})},onNodeClick:function(e){b(e.target,`data-pc-section`,`nodetogglebutton`)||b(e.target,`data-pc-section`,`nodetogglebuttonicon`)||this.selectionMode&&this.$emit(`node-click`,this.node)},onChildNodeClick:function(e){this.$emit(`node-click`,e)},toggleNode:function(){this.$emit(`node-toggle`,this.node)},onChildNodeToggle:function(e){this.$emit(`node-toggle`,e)},onKeydown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggleNode(),e.preventDefault())}},computed:{leaf:function(){return this.node.leaf!==!1&&!(this.node.children&&this.node.children.length)},colspan:function(){return this.node.children&&this.node.children.length?this.node.children.length*2:null},childStyle:function(){return{visibility:!this.leaf&&this.expanded?`inherit`:`hidden`}},expanded:function(){return this.collapsedKeys[this.node.key]===void 0},selectable:function(){return this.selectionMode&&this.node.selectable!==!1},selected:function(){return this.selectable&&this.selectionKeys&&this.selectionKeys[this.node.key]===!0},toggleable:function(){return this.collapsible&&this.node.collapsible!==!1&&!this.leaf}},components:{ChevronDownIcon:C,ChevronUpIcon:w}},F=[`colspan`],I=[`colspan`],L=[`colspan`];P.render=function(r,i,c,u,p,g){var y=n(`OrganizationChartNode`,!0);return m(),v(`table`,t({class:r.cx(`table`)},r.ptm(`table`)),[f(`tbody`,l(s(r.ptm(`body`))),[c.node?(m(),v(`tr`,l(t({key:0},r.ptm(`row`))),[f(`td`,t({colspan:g.colspan},r.ptm(`cell`)),[f(`div`,t({class:[r.cx(`node`),c.node.styleClass],onClick:i[2]||=function(){return g.onNodeClick&&g.onNodeClick.apply(g,arguments)}},g.getPTOptions(`node`)),[(m(),d(a(c.templates[c.node.type]||c.templates.default),{node:c.node},null,8,[`node`])),g.toggleable?(m(),v(`a`,t({key:0,tabindex:`0`,class:r.cx(`nodeToggleButton`),onClick:i[0]||=function(){return g.toggleNode&&g.toggleNode.apply(g,arguments)},onKeydown:i[1]||=function(){return g.onKeydown&&g.onKeydown.apply(g,arguments)}},g.getPTOptions(`nodeToggleButton`)),[c.templates.toggleicon||c.templates.togglericon?(m(),d(a(c.templates.toggleicon||c.templates.togglericon),t({key:0,expanded:g.expanded,class:r.cx(`nodeToggleButtonIcon`)},g.getPTOptions(`nodeToggleButtonIcon`)),null,16,[`expanded`,`class`])):(m(),d(a(g.expanded?`ChevronDownIcon`:`ChevronUpIcon`),t({key:1,class:r.cx(`nodeToggleButtonIcon`)},g.getPTOptions(`nodeToggleButtonIcon`)),null,16,[`class`]))],16)):_(``,!0)],16)],16,F)],16)):_(``,!0),f(`tr`,t({style:g.childStyle,class:r.cx(`connectors`)},r.ptm(`connectors`)),[f(`td`,t({colspan:g.colspan},r.ptm(`lineCell`)),[f(`div`,t({class:r.cx(`connectorDown`)},r.ptm(`connectorDown`)),null,16)],16,I)],16),f(`tr`,t({style:g.childStyle,class:r.cx(`connectors`)},r.ptm(`connectors`)),[c.node.children&&c.node.children.length===1?(m(),v(`td`,t({key:0,colspan:g.colspan},r.ptm(`lineCell`)),[f(`div`,t({class:r.cx(`connectorDown`)},r.ptm(`connectorDown`)),null,16)],16,L)):_(``,!0),c.node.children&&c.node.children.length>1?(m(!0),v(h,{key:1},o(c.node.children,function(e,n){return m(),v(h,{key:e.key},[f(`td`,t({class:r.cx(`connectorLeft`,{index:n})},{ref_for:!0},g.getNodeOptions(n!==0,`connectorLeft`)),`\xA0`,16),f(`td`,t({class:r.cx(`connectorRight`,{index:n})},{ref_for:!0},g.getNodeOptions(n!==c.node.children.length-1,`connectorRight`)),`\xA0`,16)],64)}),128)):_(``,!0)],16),f(`tr`,t({style:g.childStyle,class:r.cx(`nodeChildren`)},r.ptm(`nodeChildren`)),[(m(!0),v(h,null,o(c.node.children,function(n){return m(),v(`td`,t({key:n.key,colspan:`2`},{ref_for:!0},r.ptm(`nodeCell`)),[e(y,{node:n,templates:c.templates,collapsedKeys:c.collapsedKeys,onNodeToggle:g.onChildNodeToggle,collapsible:c.collapsible,selectionMode:c.selectionMode,selectionKeys:c.selectionKeys,onNodeClick:g.onChildNodeClick,pt:r.pt,unstyled:r.unstyled},null,8,[`node`,`templates`,`collapsedKeys`,`onNodeToggle`,`collapsible`,`selectionMode`,`selectionKeys`,`onNodeClick`,`pt`,`unstyled`])],16)}),128))],16)],16)],16)};function R(e){"@babel/helpers - typeof";return R=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},R(e)}function z(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function B(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?z(Object(n),!0).forEach(function(t){V(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):z(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function V(e,t,n){return(t=H(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function H(e){var t=U(e,`string`);return R(t)==`symbol`?t:t+``}function U(e,t){if(R(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(R(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var W={name:`OrganizationChart`,extends:N,inheritAttrs:!1,emits:[`node-unselect`,`node-select`,`update:selectionKeys`,`node-expand`,`node-collapse`,`update:collapsedKeys`],data:function(){return{d_collapsedKeys:this.collapsedKeys||{}}},watch:{collapsedKeys:function(e){this.d_collapsedKeys=e}},methods:{onNodeClick:function(e){var t=e.key;if(this.selectionMode){var n=this.selectionKeys?B({},this.selectionKeys):{};n[t]?(delete n[t],this.$emit(`node-unselect`,e)):(this.selectionMode===`single`&&(n={}),n[t]=!0,this.$emit(`node-select`,e)),this.$emit(`update:selectionKeys`,n)}},onNodeToggle:function(e){var t=e.key;this.d_collapsedKeys[t]?(delete this.d_collapsedKeys[t],this.$emit(`node-expand`,e)):(this.d_collapsedKeys[t]=!0,this.$emit(`node-collapse`,e)),this.d_collapsedKeys=B({},this.d_collapsedKeys),this.$emit(`update:collapsedKeys`,this.d_collapsedKeys)}},components:{OrganizationChartNode:P}};W.render=function(r,i,a,o,s,c){var l=n(`OrganizationChartNode`);return m(),v(`div`,t({class:r.cx(`root`)},r.ptmi(`root`)),[e(l,{node:r.value,templates:r.$slots,onNodeToggle:c.onNodeToggle,collapsedKeys:s.d_collapsedKeys,collapsible:r.collapsible,onNodeClick:c.onNodeClick,selectionMode:r.selectionMode,selectionKeys:r.selectionKeys,pt:r.pt,unstyled:r.unstyled},null,8,[`node`,`templates`,`onNodeToggle`,`collapsedKeys`,`collapsible`,`onNodeClick`,`selectionMode`,`selectionKeys`,`pt`,`unstyled`])],16)};var G={class:`grid`},K={class:`card xl-4`},q={class:`card-header`},J={class:`row`},Y={class:`card xl-4`},X={class:`card xl-4`},Z={class:`card-header`},Q={class:`muted`},$={class:`card`},ee={class:`org-wrap`},te={class:`org-person`},ne={class:`muted`},re={class:`org-team`},ie={class:`muted`},ae=j({__name:`Tree`,setup(t){let n=i(D),a=i({0:!0}),o=i(null),s=i({"1-0":{checked:!0,partialChecked:!1}}),l=(e,t={})=>{for(let n of e)n.children?.length&&(t[n.key]=!0,l(n.children,t));return t},d=()=>a.value=l(n.value),h=()=>a.value={},_=p(()=>Object.values(s.value||{}).filter(e=>e.checked).length),b=i(O);return(t,i)=>(m(),v(`div`,null,[i[7]||=f(`div`,{class:`page-header`},[f(`div`,null,[f(`h1`,null,`Tree`),f(`p`,null,`Hierarchical data as trees and an organization chart.`)])],-1),f(`div`,G,[f(`section`,K,[f(`div`,q,[i[3]||=f(`div`,{class:`card-title`},`Basic`,-1),f(`div`,J,[e(g(T),{icon:`pi pi-plus`,text:``,rounded:``,size:`small`,"aria-label":`Expand all`,onClick:d}),e(g(T),{icon:`pi pi-minus`,text:``,rounded:``,size:`small`,"aria-label":`Collapse all`,onClick:h})])]),e(g(y),{"expanded-keys":a.value,"onUpdate:expandedKeys":i[0]||=e=>a.value=e,value:n.value,class:`tree`},null,8,[`expanded-keys`,`value`])]),f(`section`,Y,[i[4]||=f(`div`,{class:`card-header`},[f(`div`,{class:`card-title`},`Single selection + filter`)],-1),e(g(y),{"selection-keys":o.value,"onUpdate:selectionKeys":i[1]||=e=>o.value=e,value:n.value,"selection-mode":`single`,filter:``,"filter-mode":`lenient`,"filter-placeholder":`Find a file`,class:`tree`},null,8,[`selection-keys`,`value`])]),f(`section`,X,[f(`div`,Z,[i[5]||=f(`div`,{class:`card-title`},`Checkbox selection`,-1),f(`span`,Q,u(_.value)+` checked`,1)]),e(g(y),{"selection-keys":s.value,"onUpdate:selectionKeys":i[2]||=e=>s.value=e,value:n.value,"selection-mode":`checkbox`,class:`tree`},null,8,[`selection-keys`,`value`])]),f(`section`,$,[i[6]||=f(`div`,{class:`card-header`},[f(`div`,null,[f(`div`,{class:`card-title`},`Organization chart`),f(`div`,{class:`card-subtitle`},`Leadership and teams. Click a node to collapse its branch.`)])],-1),f(`div`,ee,[e(g(W),{value:b.value,collapsible:``},{person:r(({node:e})=>[f(`div`,te,[f(`span`,{class:`initials big`,style:c(g(A)(e.data.name))},u(g(k)(e.data.name)),5),f(`strong`,null,u(e.data.name),1),f(`span`,ne,u(e.data.title),1)])]),team:r(({node:t})=>[f(`div`,re,[e(g(E),{icon:`pi pi-users`,shape:`circle`,class:`team-avatar`}),f(`strong`,null,u(t.data.name),1),f(`span`,ie,u(t.data.title),1)])]),_:1},8,[`value`])])])])]))}},[[`__scopeId`,`data-v-e7e81cb9`]]);export{ae as default};