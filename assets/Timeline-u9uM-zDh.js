import{C as e,D as t,H as n,J as r,N as i,P as a,S as o,X as s,Z as c,g as l,j as u,p as d,q as f,v as p,y as m}from"./vue-6atPmHqC.js";import{t as h}from"./classnames-CRHlWn3X.js";import{Ot as g,r as _,t as v}from"./basecomponent-WWhiyXT9.js";import{t as y}from"./tag-BppPfG2J.js";import{r as b}from"./uikit-lf-VYYoA.js";import{i as ee,t as x}from"./format-Dk8hrWJm.js";import{t as S}from"./_plugin-vue_export-helper-BDNMzG2s.js";var C=_.extend({name:`timeline`,style:`
    .p-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .p-timeline-left .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-left .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event {
        flex-direction: row-reverse;
    }

    .p-timeline-right .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical .p-timeline-event-opposite,
    .p-timeline-vertical .p-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .p-timeline-vertical .p-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .p-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .p-timeline-event:last-child {
        min-height: 0;
    }

    .p-timeline-event-opposite {
        flex: 1;
    }

    .p-timeline-event-content {
        flex: 1;
    }

    .p-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .p-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .p-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .p-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .p-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .p-timeline-horizontal {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .p-timeline-horizontal .p-timeline-event:last-child {
        flex: 0;
    }

    .p-timeline-horizontal .p-timeline-event-separator {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .p-timeline-horizontal .p-timeline-event-opposite,
    .p-timeline-horizontal .p-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .p-timeline-horizontal.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .p-timeline-bottom .p-timeline-event {
        flex-direction: column-reverse;
    }
`,classes:{root:function(e){var t=e.props;return[`p-timeline p-component`,`p-timeline-`+t.align,`p-timeline-`+t.layout]},event:`p-timeline-event`,eventOpposite:`p-timeline-event-opposite`,eventSeparator:`p-timeline-event-separator`,eventMarker:`p-timeline-event-marker`,eventConnector:`p-timeline-event-connector`,eventContent:`p-timeline-event-content`}}),w={name:`BaseTimeline`,extends:v,props:{value:null,align:{mode:String,default:`left`},layout:{mode:String,default:`vertical`},dataKey:null},style:C,provide:function(){return{$pcTimeline:this,$parentInstance:this}}};function T(e){"@babel/helpers - typeof";return T=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},T(e)}function E(e,t,n){return(t=D(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function D(e){var t=O(e,`string`);return T(t)==`symbol`?t:t+``}function O(e,t){if(T(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(T(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var k={name:`Timeline`,extends:w,inheritAttrs:!1,methods:{getKey:function(e,t){return this.dataKey?g(e,this.dataKey):t},getPTOptions:function(e,t){return this.ptm(e,{context:{index:t,count:this.value.length}})}},computed:{dataP:function(){return h(E(E({},this.layout,this.layout),this.align,this.align))}}},A=[`data-p`],j=[`data-p`],M=[`data-p`],N=[`data-p`],P=[`data-p`],F=[`data-p`],I=[`data-p`];k.render=function(e,n,r,o,s,c){return u(),m(`ol`,t({class:e.cx(`root`)},e.ptmi(`root`),{"data-p":c.dataP}),[(u(!0),m(d,null,i(e.value,function(n,r){return u(),m(`li`,t({key:c.getKey(n,r),class:e.cx(`event`)},{ref_for:!0},c.getPTOptions(`event`,r),{"data-p":c.dataP}),[l(`div`,t({class:e.cx(`eventOpposite`,{index:r})},{ref_for:!0},c.getPTOptions(`eventOpposite`,r),{"data-p":c.dataP}),[a(e.$slots,`opposite`,{item:n,index:r})],16,M),l(`div`,t({class:e.cx(`eventSeparator`)},{ref_for:!0},c.getPTOptions(`eventSeparator`,r),{"data-p":c.dataP}),[a(e.$slots,`marker`,{item:n,index:r},function(){return[l(`div`,t({class:e.cx(`eventMarker`)},{ref_for:!0},c.getPTOptions(`eventMarker`,r),{"data-p":c.dataP}),null,16,P)]}),r===e.value.length-1?p(``,!0):a(e.$slots,`connector`,{key:0,item:n,index:r},function(){return[l(`div`,t({class:e.cx(`eventConnector`)},{ref_for:!0},c.getPTOptions(`eventConnector`,r),{"data-p":c.dataP}),null,16,F)]})],16,N),l(`div`,t({class:e.cx(`eventContent`)},{ref_for:!0},c.getPTOptions(`eventContent`,r),{"data-p":c.dataP}),[a(e.$slots,`content`,{item:n,index:r})],16,I)],16,j)}),128))],16,A)};var L={class:`grid`},R={class:`card md-6 xl-3`},z={class:`card md-6 xl-3`},B={class:`card md-6 xl-3`},te={class:`card md-6 xl-3`},V={class:`muted small`},H={class:`card xl-6`},U={class:`marker`},W={class:`event`},G={class:`event-head`},K={class:`muted small`},q={class:`muted`},J={class:`card xl-6`},Y={class:`ver`},X={class:`mono`},Z={class:`muted small`},Q={class:`release`},ne={class:`event-head`},re={class:`muted`},ie={class:`card`},ae={class:`h-scroll`},oe={class:`marker small`},$={class:`muted small`},se={class:`card`},ce={class:`feed`},le={class:`feed-body`},ue={class:`accent`},de={key:0},fe={class:`muted small`},pe=S({__name:`Timeline`,setup(t){let a=[`Ordered`,`Processing`,`Shipped`,`Delivered`],h=[{version:`v3.2`,date:`Dec 2026`,title:`Mail and chat apps`,text:`Two new apps with threads, attachments and read receipts.`,tag:`Feature`,severity:`success`},{version:`v3.1`,date:`Oct 2026`,title:`Faster tables`,text:`Virtual scrolling and frozen columns for 100k+ rows.`,tag:`Performance`,severity:`info`},{version:`v3.0`,date:`Aug 2026`,title:`New theme engine`,text:`Presets, surfaces and seven menu layouts.`,tag:`Major`,severity:`contrast`},{version:`v2.9`,date:`Jun 2026`,title:`Security fixes`,text:`Patched session handling and added audit logs.`,tag:`Security`,severity:`warn`}],g=[{who:`Amara Okafor`,what:`commented on`,target:`Launch checklist`,time:`10 min ago`,note:`“Can we move the press release to Thursday?”`},{who:`Kenji Tanaka`,what:`merged`,target:`PR #482 — chart theming`,time:`1 h ago`},{who:`Leila Haddad`,what:`uploaded 3 files to`,target:`Brand assets`,time:`3 h ago`},{who:`Diego Silva`,what:`closed`,target:`Bug #219 — export timeout`,time:`Yesterday`}];return(t,_)=>(u(),m(`div`,null,[_[8]||=l(`div`,{class:`page-header`},[l(`div`,null,[l(`h1`,null,`Timeline`),l(`p`,null,`Sequences of events in vertical and horizontal layouts.`)])],-1),l(`div`,L,[l(`section`,R,[_[0]||=l(`div`,{class:`card-title`},`Left aligned`,-1),e(f(k),{value:a},{content:n(({item:e})=>[o(c(e),1)]),_:1})]),l(`section`,z,[_[1]||=l(`div`,{class:`card-title`},`Right aligned`,-1),e(f(k),{value:a,align:`right`},{content:n(({item:e})=>[o(c(e),1)]),_:1})]),l(`section`,B,[_[2]||=l(`div`,{class:`card-title`},`Alternate`,-1),e(f(k),{value:a,align:`alternate`},{content:n(({item:e})=>[o(c(e),1)]),_:1})]),l(`section`,te,[_[3]||=l(`div`,{class:`card-title`},`Opposite content`,-1),e(f(k),{value:f(b)},{opposite:n(({item:e})=>[l(`span`,V,c(e.date.split(`,`)[0]),1)]),content:n(({item:e})=>[o(c(e.status),1)]),_:1},8,[`value`])]),l(`section`,H,[_[4]||=l(`div`,{class:`card-title`},`Order tracking`,-1),e(f(k),{value:f(b),class:`custom`},{marker:n(({item:e})=>[l(`span`,U,[l(`i`,{class:r(e.icon)},null,2)])]),content:n(({item:e})=>[l(`div`,W,[l(`div`,G,[l(`strong`,null,c(e.status),1),l(`span`,K,c(e.date),1)]),l(`p`,q,c(e.text),1)])]),_:1},8,[`value`])]),l(`section`,J,[_[5]||=l(`div`,{class:`card-title`},`Changelog`,-1),e(f(k),{value:h,class:`changelog`},{opposite:n(({item:e})=>[l(`div`,Y,[l(`strong`,X,c(e.version),1),l(`span`,Z,c(e.date),1)])]),content:n(({item:t})=>[l(`div`,Q,[l(`div`,ne,[l(`strong`,null,c(t.title),1),e(f(y),{value:t.tag,severity:t.severity},null,8,[`value`,`severity`])]),l(`p`,re,c(t.text),1)])]),_:1})]),l(`section`,ie,[_[6]||=l(`div`,{class:`card-title`},`Horizontal`,-1),l(`div`,ae,[e(f(k),{value:f(b),layout:`horizontal`,align:`top`,class:`horizontal`},{marker:n(({item:e})=>[l(`span`,oe,[l(`i`,{class:r(e.icon)},null,2)])]),content:n(({item:e})=>[l(`strong`,null,c(e.status),1),l(`div`,$,c(e.date),1)]),_:1},8,[`value`])])]),l(`section`,se,[_[7]||=l(`div`,{class:`card-title`},`Team activity`,-1),l(`ul`,ce,[(u(),m(d,null,i(g,e=>l(`li`,{key:e.time+e.who},[l(`span`,{class:`initials`,style:s(f(x)(e.who))},c(f(ee)(e.who)),5),l(`div`,le,[l(`p`,null,[l(`strong`,null,c(e.who),1),o(` `+c(e.what)+` `,1),l(`strong`,ue,c(e.target),1)]),e.note?(u(),m(`blockquote`,de,c(e.note),1)):p(``,!0),l(`span`,fe,c(e.time),1)])])),64))])])])]))}},[[`__scopeId`,`data-v-fe36444a`]]);export{pe as default};