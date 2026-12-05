import{C as e,D as t,F as n,H as r,I as i,J as a,K as o,L as s,N as c,P as l,S as u,T as d,U as f,X as p,Y as m,Z as h,_ as g,a as _,g as v,j as y,p as b,q as x,u as S,v as C,y as w}from"./vue-6atPmHqC.js";import{t as T}from"./menu-BrzwcBWe.js";import{A as E,At as D,B as O,Et as k,K as A,N as ee,S as te,Tt as j,V as M,X as ne,at as N,ft as P,ht as F,ot as re,pt as I,r as L,t as R,v as ie,wt as z}from"./basecomponent-WWhiyXT9.js";import{t as B}from"./zindex-cO8iUN-n.js";import{t as ae}from"./bars-3-hVfZXr.js";import{t as V}from"./angledown-C2xkEqhy.js";import{t as H}from"./angleright-S9bfWF4J.js";import{i as U,n as oe,t as se}from"./button-DsgIoLeT.js";import{t as ce}from"./tieredmenu-aDRmkwXA.js";import{t as le}from"./portal-Da6BHVfz.js";import{t as W}from"./chevronright-8NXZx5RW.js";import{t as ue}from"./chevrondown-BN9cNe2R.js";import{n as de,r as fe,t as G}from"./step-pnha3sx5.js";import{n as pe,r as me,t as K}from"./tab-BQuftAc0.js";import{t as he}from"./tooltip-DT-F13Ch.js";import{t as ge}from"./inputtext-BcvZ-lD2.js";import{n as _e}from"./usetoast-B-9bfpRQ.js";import{t as ve}from"./_plugin-vue_export-helper-BDNMzG2s.js";var ye=L.extend({name:`menubar`,style:`
    .p-menubar {
        display: flex;
        align-items: center;
        background: dt('menubar.background');
        border: 1px solid dt('menubar.border.color');
        border-radius: dt('menubar.border.radius');
        color: dt('menubar.color');
        padding: dt('menubar.padding');
        gap: dt('menubar.gap');
    }

    .p-menubar-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-menubar-root-list,
    .p-menubar-submenu {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
    }

    .p-menubar-root-list {
        align-items: center;
        flex-wrap: wrap;
        gap: dt('menubar.gap');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content {
        border-radius: dt('menubar.base.item.border.radius');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.base.item.padding');
    }

    .p-menubar-item-content {
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration');
        border-radius: dt('menubar.item.border.radius');
        color: dt('menubar.item.color');
    }

    .p-menubar-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menubar.item.padding');
        gap: dt('menubar.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-menubar-item-label {
        line-height: 1;
    }

    .p-menubar-item-icon {
        color: dt('menubar.item.icon.color');
    }

    .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.color');
        margin-left: auto;
        font-size: dt('menubar.submenu.icon.size');
        width: dt('menubar.submenu.icon.size');
        height: dt('menubar.submenu.icon.size');
    }

    .p-menubar-submenu .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-item.p-focus > .p-menubar-item-content {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item-active > .p-menubar-item-content {
        color: dt('menubar.item.active.color');
        background: dt('menubar.item.active.background');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.active.color');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.active.color');
    }

    .p-menubar-submenu {
        display: none;
        position: absolute;
        min-width: 12.5rem;
        z-index: 1;
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        border-radius: dt('menubar.submenu.border.radius');
        box-shadow: dt('menubar.submenu.shadow');
        color: dt('menubar.submenu.color');
        flex-direction: column;
        padding: dt('menubar.submenu.padding');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-submenu .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-submenu .p-menubar-item {
        position: relative;
    }

    .p-menubar-submenu > .p-menubar-item-active > .p-menubar-submenu {
        display: block;
        left: 100%;
        top: 0;
    }

    .p-menubar-end {
        margin-left: auto;
        align-self: center;
    }

    .p-menubar-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('menubar.mobile.button.size');
        height: dt('menubar.mobile.button.size');
        position: relative;
        color: dt('menubar.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('menubar.mobile.button.border.radius');
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration'),
            outline-color dt('menubar.transition.duration');
        outline-color: transparent;
    }

    .p-menubar-button:hover {
        color: dt('menubar.mobile.button.hover.color');
        background: dt('menubar.mobile.button.hover.background');
    }

    .p-menubar-button:focus-visible {
        box-shadow: dt('menubar.mobile.button.focus.ring.shadow');
        outline: dt('menubar.mobile.button.focus.ring.width') dt('menubar.mobile.button.focus.ring.style') dt('menubar.mobile.button.focus.ring.color');
        outline-offset: dt('menubar.mobile.button.focus.ring.offset');
    }

    .p-menubar-mobile {
        position: relative;
    }

    .p-menubar-mobile .p-menubar-button {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list {
        position: absolute;
        display: none;
        width: 100%;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        padding: dt('menubar.submenu.padding');
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        box-shadow: dt('menubar.submenu.shadow');
        border-radius: dt('menubar.submenu.border.radius');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-mobile .p-menubar-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.item.padding');
    }

    .p-menubar-mobile-active .p-menubar-root-list {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-item {
        width: 100%;
        position: static;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon:dir(rtl),
    .p-menubar-mobile .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-180deg);
    }

    .p-menubar-mobile .p-menubar-submenu .p-menubar-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-menubar-mobile .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-90deg);
    }

    .p-menubar-mobile .p-menubar-submenu {
        width: 100%;
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('menubar.submenu.mobile.indent');
        padding-inline-end: 0;
    }
`,classes:{root:function(e){var t=e.instance;return[`p-menubar p-component`,{"p-menubar-mobile":t.queryMatches,"p-menubar-mobile-active":t.mobileActive}]},start:`p-menubar-start`,button:`p-menubar-button`,rootList:`p-menubar-root-list`,item:function(e){var t=e.instance,n=e.processedItem;return[`p-menubar-item`,{"p-menubar-item-active":t.isItemActive(n),"p-focus":t.isItemFocused(n),"p-disabled":t.isItemDisabled(n)}]},itemContent:`p-menubar-item-content`,itemLink:`p-menubar-item-link`,itemIcon:`p-menubar-item-icon`,itemLabel:`p-menubar-item-label`,submenuIcon:`p-menubar-submenu-icon`,submenu:`p-menubar-submenu`,separator:`p-menubar-separator`,end:`p-menubar-end`},inlineStyles:{submenu:function(e){var t=e.instance,n=e.processedItem;return{display:t.isItemActive(n)?`flex`:`none`}}}}),be={name:`BaseMenubar`,extends:R,props:{model:{type:Array,default:null},buttonProps:{type:null,default:null},breakpoint:{type:String,default:`960px`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:ye,provide:function(){return{$pcMenubar:this,$parentInstance:this}}},q={name:`MenubarSub`,hostName:`Menubar`,extends:R,emits:[`item-mouseenter`,`item-click`,`item-mousemove`],props:{items:{type:Array,default:null},root:{type:Boolean,default:!1},popup:{type:Boolean,default:!1},mobileActive:{type:Boolean,default:!1},templates:{type:Object,default:null},level:{type:Number,default:0},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},activeItemPath:{type:Object,default:null}},list:null,methods:{getItemId:function(e){return`${this.menuId}_${e.key}`},getItemKey:function(e){return this.getItemId(e)},getItemProp:function(e,t,n){return e&&e.item?k(e.item[t],n):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},getItemLabelId:function(e){return`${this.menuId}_${e.key}_label`},getPTOptions:function(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e),level:this.level}})},isItemActive:function(e){return this.activeItemPath.some(function(t){return t.key===e.key})},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemFocused:function(e){return this.focusedItemId===this.getItemId(e)},isItemGroup:function(e){return D(e.items)},onItemClick:function(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter:function(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove:function(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaPosInset:function(e){return e-this.calculateAriaSetSize.slice(0,e).length+1},getMenuItemProps:function(e,n){return{action:t({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,n,`itemLink`)),icon:t({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,n,`itemIcon`)),label:t({class:this.cx(`itemLabel`)},this.getPTOptions(e,n,`itemLabel`)),submenuicon:t({class:this.cx(`submenuIcon`)},this.getPTOptions(e,n,`submenuIcon`))}}},computed:{calculateAriaSetSize:function(){var e=this;return this.items.filter(function(t){return e.isItemVisible(t)&&e.getItemProp(t,`separator`)})},getAriaSetSize:function(){var e=this;return this.items.filter(function(t){return e.isItemVisible(t)&&!e.getItemProp(t,`separator`)}).length}},components:{AngleRightIcon:H,AngleDownIcon:V},directives:{ripple:U}},xe=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],Se=[`onClick`,`onMouseenter`,`onMousemove`],Ce=[`href`,`target`],we=[`id`],Te=[`id`];q.render=function(e,r,o,l,u,d){var m=n(`MenubarSub`,!0),_=i(`ripple`);return y(),w(`ul`,t({class:o.level===0?e.cx(`rootList`):e.cx(`submenu`)},o.level===0?e.ptm(`rootList`):e.ptm(`submenu`)),[(y(!0),w(b,null,c(o.items,function(n,i){return y(),w(b,{key:d.getItemKey(n)},[d.isItemVisible(n)&&!d.getItemProp(n,`separator`)?(y(),w(`li`,t({key:0,id:d.getItemId(n),style:d.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),d.getItemProp(n,`class`)],role:`menuitem`,"aria-label":d.getItemLabel(n),"aria-disabled":d.isItemDisabled(n)||void 0,"aria-expanded":d.isItemGroup(n)?d.isItemActive(n):void 0,"aria-haspopup":d.isItemGroup(n)&&!d.getItemProp(n,`to`)?`menu`:void 0,"aria-setsize":d.getAriaSetSize,"aria-posinset":d.getAriaPosInset(i)},{ref_for:!0},d.getPTOptions(n,i,`item`),{"data-p-active":d.isItemActive(n),"data-p-focused":d.isItemFocused(n),"data-p-disabled":d.isItemDisabled(n)}),[v(`div`,t({class:e.cx(`itemContent`),onClick:function(e){return d.onItemClick(e,n)},onMouseenter:function(e){return d.onItemMouseEnter(e,n)},onMousemove:function(e){return d.onItemMouseMove(e,n)}},{ref_for:!0},d.getPTOptions(n,i,`itemContent`)),[o.templates.item?(y(),g(s(o.templates.item),{key:1,item:n.item,root:o.root,hasSubmenu:!!d.getItemProp(n,`items`),label:d.getItemLabel(n),props:d.getMenuItemProps(n,i)},null,8,[`item`,`root`,`hasSubmenu`,`label`,`props`])):f((y(),w(`a`,t({key:0,href:d.getItemProp(n,`url`),class:e.cx(`itemLink`),target:d.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},d.getPTOptions(n,i,`itemLink`)),[o.templates.itemicon?(y(),g(s(o.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):d.getItemProp(n,`icon`)?(y(),w(`span`,t({key:1,class:[e.cx(`itemIcon`),d.getItemProp(n,`icon`)]},{ref_for:!0},d.getPTOptions(n,i,`itemIcon`)),null,16)):C(``,!0),v(`span`,t({id:d.getItemLabelId(n),class:e.cx(`itemLabel`)},{ref_for:!0},d.getPTOptions(n,i,`itemLabel`)),h(d.getItemLabel(n)),17,we),d.getItemProp(n,`items`)?(y(),w(b,{key:2},[o.templates.submenuicon?(y(),g(s(o.templates.submenuicon),{key:0,root:o.root,active:d.isItemActive(n),class:a(e.cx(`submenuIcon`))},null,8,[`root`,`active`,`class`])):(y(),g(s(o.root?`AngleDownIcon`:`AngleRightIcon`),t({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},d.getPTOptions(n,i,`submenuIcon`)),null,16,[`class`]))],64)):C(``,!0)],16,Ce)),[[_]])],16,Se),d.isItemVisible(n)&&d.isItemGroup(n)?(y(),g(m,{key:0,id:d.getItemId(n)+`_list`,menuId:o.menuId,role:`menu`,style:p(e.sx(`submenu`,!0,{processedItem:n})),focusedItemId:o.focusedItemId,items:n.items,mobileActive:o.mobileActive,activeItemPath:o.activeItemPath,templates:o.templates,level:o.level+1,"aria-labelledby":d.getItemLabelId(n),pt:e.pt,unstyled:e.unstyled,onItemClick:r[0]||=function(t){return e.$emit(`item-click`,t)},onItemMouseenter:r[1]||=function(t){return e.$emit(`item-mouseenter`,t)},onItemMousemove:r[2]||=function(t){return e.$emit(`item-mousemove`,t)}},null,8,[`id`,`menuId`,`style`,`focusedItemId`,`items`,`mobileActive`,`activeItemPath`,`templates`,`level`,`aria-labelledby`,`pt`,`unstyled`])):C(``,!0)],16,xe)):C(``,!0),d.isItemVisible(n)&&d.getItemProp(n,`separator`)?(y(),w(`li`,t({key:1,id:d.getItemId(n),class:[e.cx(`separator`),d.getItemProp(n,`class`)],style:d.getItemProp(n,`style`),role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,Te)):C(``,!0)],64)}),128))],16)};var J={name:`Menubar`,extends:be,inheritAttrs:!1,emits:[`focus`,`blur`],matchMediaListener:null,data:function(){return{mobileActive:!1,focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],dirty:!1,query:null,queryMatches:!1}},watch:{activeItemPath:function(e){D(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}},outsideClickListener:null,container:null,menubar:null,mounted:function(){this.bindMatchMediaListener()},beforeUnmount:function(){this.mobileActive=!1,this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.container&&B.clear(this.container),this.container=null},methods:{getItemProp:function(e,t){return e?k(e[t]):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup:function(e){return D(this.getItemProp(e,`items`))},isItemSeparator:function(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel:function(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup:function(e){return e&&D(e.items)},toggle:function(e){var t=this;this.mobileActive?(this.mobileActive=!1,B.clear(this.menubar),this.hide()):(this.mobileActive=!0,B.set(`menu`,this.menubar,this.$primevue.config.zIndex.menu),setTimeout(function(){t.show()},1)),this.bindOutsideClickListener(),e.preventDefault()},show:function(){A(this.menubar)},hide:function(e,t){var n=this;this.mobileActive&&(this.mobileActive=!1,setTimeout(function(){A(n.$refs.menubutton)},0)),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},t&&A(this.menubar),this.dirty=!1},onFocus:function(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur:function(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown:function(e){var t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&P(e.key)&&this.searchItems(e,e.key)}},onItemChange:function(e,t){var n=e.processedItem,r=e.isFocus;if(!j(n)){var i=n.index,a=n.key,o=n.level,s=n.parentKey,c=n.items,l=D(c),u=this.activeItemPath.filter(function(e){return e.parentKey!==s&&e.parentKey!==a});l&&u.push(n),this.focusedItemInfo={index:i,level:o,parentKey:s},l&&(this.dirty=!0),r&&A(this.menubar),t===`hover`&&this.queryMatches||(this.activeItemPath=u)}},onItemClick:function(e){var t=e.originalEvent,n=e.processedItem,r=this.isProccessedItemGroup(n),i=j(n.parent);if(this.isSelected(n)){var a=n.index,o=n.key,s=n.level,c=n.parentKey;this.activeItemPath=this.activeItemPath.filter(function(e){return o!==e.key&&o.startsWith(e.key)}),this.focusedItemInfo={index:a,level:s,parentKey:c},this.dirty=!i,A(this.menubar)}else if(r)this.onItemChange(e);else{var l=i?n:this.activeItemPath.find(function(e){return e.parentKey===``});this.hide(t),this.changeFocusedItemIndex(t,l?l.index:-1),this.mobileActive=!1,A(this.menubar)}},onItemMouseEnter:function(e){this.dirty&&this.onItemChange(e,`hover`)},onItemMouseMove:function(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},menuButtonClick:function(e){this.toggle(e)},menuButtonKeydown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)},onArrowDownKey:function(e){var t=this.visibleItems[this.focusedItemInfo.index];if(t&&j(t.parent))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowRightKey(e));else{var n=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,n)}e.preventDefault()},onArrowUpKey:function(e){var t=this,n=this.visibleItems[this.focusedItemInfo.index];if(j(n.parent)){if(this.isProccessedItemGroup(n)){this.onItemChange({originalEvent:e,processedItem:n}),this.focusedItemInfo={index:-1,parentKey:n.key};var r=this.findLastItemIndex();this.changeFocusedItemIndex(e,r)}}else{var i=this.activeItemPath.find(function(e){return e.key===n.parentKey});if(this.focusedItemInfo.index===0)this.focusedItemInfo={index:-1,parentKey:i?i.parentKey:``},this.searchValue=``,this.onArrowLeftKey(e),this.activeItemPath=this.activeItemPath.filter(function(e){return e.parentKey!==t.focusedItemInfo.parentKey});else{var a=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,a)}}e.preventDefault()},onArrowLeftKey:function(e){var t=this,n=this.visibleItems[this.focusedItemInfo.index],r=n?this.activeItemPath.find(function(e){return e.key===n.parentKey}):null;if(r)this.onItemChange({originalEvent:e,processedItem:r}),this.activeItemPath=this.activeItemPath.filter(function(e){return e.parentKey!==t.focusedItemInfo.parentKey}),e.preventDefault();else{var i=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,i),e.preventDefault()}},onArrowRightKey:function(e){var t=this.visibleItems[this.focusedItemInfo.index];if(t&&this.activeItemPath.find(function(e){return e.key===t.parentKey}))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowDownKey(e));else{var n=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,n),e.preventDefault()}},onHomeKey:function(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey:function(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey:function(e){if(this.focusedItemInfo.index!==-1){var t=N(this.menubar,`li[id="${this.focusedItemId}"]`),n=t&&N(t,`a[data-pc-section="itemlink"]`);n?n.click():t&&t.click();var r=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(r)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey:function(e){this.onEnterKey(e)},onEscapeKey:function(e){if(this.focusedItemInfo.level!==0){var t=this.focusedItemInfo;this.hide(e,!1),this.focusedItemInfo={index:Number(t.parentKey.split(`_`)[0]),level:0,parentKey:``}}e.preventDefault()},onTabKey:function(e){if(this.focusedItemInfo.index!==-1){var t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},bindOutsideClickListener:function(){var e=this;this.outsideClickListener||(this.outsideClickListener=function(t){var n=e.container&&!e.container.contains(t.target),r=!e.target||e.target!==t.target&&!e.target.contains(t.target);n&&r&&e.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener:function(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener:function(){var e=this;this.resizeListener||(this.resizeListener=function(t){M()||e.hide(t,!0),e.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener:function(){var e=this;if(!this.matchMediaListener){var t=matchMedia(`(max-width: ${this.breakpoint})`);this.query=t,this.queryMatches=t.matches,this.matchMediaListener=function(){e.queryMatches=t.matches,e.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener:function(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched:function(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem:function(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem:function(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected:function(e){return this.activeItemPath.some(function(t){return t.key===e.key})},findFirstItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidItem(t)})},findLastItemIndex:function(){var e=this;return I(this.visibleItems,function(t){return e.isValidItem(t)})},findNextItemIndex:function(e){var t=this,n=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(function(e){return t.isValidItem(e)}):-1;return n>-1?n+e+1:e},findPrevItemIndex:function(e){var t=this,n=e>0?I(this.visibleItems.slice(0,e),function(e){return t.isValidItem(e)}):-1;return n>-1?n:e},findSelectedItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidSelectedItem(t)})},findFirstFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems:function(e,t){var n=this;this.searchValue=(this.searchValue||``)+t;var r=-1,i=!1;return this.focusedItemInfo.index===-1?r=this.visibleItems.findIndex(function(e){return n.isItemMatched(e)}):(r=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}),r=r===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}):r+this.focusedItemInfo.index),r!==-1&&(i=!0),r===-1&&this.focusedItemInfo.index===-1&&(r=this.findFirstFocusedItemIndex()),r!==-1&&this.changeFocusedItemIndex(e,r),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){n.searchValue=``,n.searchTimeout=null},500),i},changeFocusedItemIndex:function(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1,t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=N(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems:function(e){var t=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:``,a=[];return e&&e.forEach(function(e,o){var s=(i===``?``:i+`_`)+o,c={item:e,index:o,level:n,key:s,parent:r,parentKey:i};c.items=t.createProcessedItems(e.items,n+1,c,s),a.push(c)}),a},containerRef:function(e){this.container=e},menubarRef:function(e){this.menubar=e?e.$el:void 0}},computed:{processedItems:function(){return this.createProcessedItems(this.model||[])},visibleItems:function(){var e=this,t=this.activeItemPath.find(function(t){return t.key===e.focusedItemInfo.parentKey});return t?t.items:this.processedItems},focusedItemId:function(){return this.focusedItemInfo.index===-1?null:`${this.$id}${D(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{MenubarSub:q,BarsIcon:ae}};function Y(e){"@babel/helpers - typeof";return Y=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Y(e)}function X(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function Ee(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?X(Object(n),!0).forEach(function(t){De(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):X(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function De(e,t,n){return(t=Oe(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Oe(e){var t=ke(e,`string`);return Y(t)==`symbol`?t:t+``}function ke(e,t){if(Y(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(Y(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var Ae=[`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-label`];J.render=function(r,i,o,s,c,u){var f=n(`BarsIcon`),p=n(`MenubarSub`);return y(),w(`div`,t({ref:u.containerRef,class:r.cx(`root`)},r.ptmi(`root`)),[r.$slots.start?(y(),w(`div`,t({key:0,class:r.cx(`start`)},r.ptm(`start`)),[l(r.$slots,`start`)],16)):C(``,!0),l(r.$slots,r.$slots.button?`button`:`menubutton`,{id:r.$id,class:a(r.cx(`button`)),toggleCallback:function(e){return u.menuButtonClick(e)}},function(){return[r.model&&r.model.length>0?(y(),w(`a`,t({key:0,ref:`menubutton`,role:`button`,tabindex:`0`,class:r.cx(`button`),"aria-haspopup":!!(r.model.length&&r.model.length>0),"aria-expanded":c.mobileActive,"aria-controls":r.$id,"aria-label":r.$primevue.config.locale.aria?.navigation,onClick:i[0]||=function(e){return u.menuButtonClick(e)},onKeydown:i[1]||=function(e){return u.menuButtonKeydown(e)}},Ee(Ee({},r.buttonProps),r.ptm(`button`))),[l(r.$slots,r.$slots.buttonicon?`buttonicon`:`menubuttonicon`,{},function(){return[e(f,m(d(r.ptm(`buttonicon`))),null,16)]})],16,Ae)):C(``,!0)]}),e(p,{ref:u.menubarRef,id:r.$id+`_list`,role:`menubar`,items:u.processedItems,templates:r.$slots,root:!0,mobileActive:c.mobileActive,tabindex:`0`,"aria-activedescendant":c.focused?u.focusedItemId:void 0,menuId:r.$id,focusedItemId:c.focused?u.focusedItemId:void 0,activeItemPath:c.activeItemPath,level:0,"aria-labelledby":r.ariaLabelledby,"aria-label":r.ariaLabel,pt:r.pt,unstyled:r.unstyled,onFocus:u.onFocus,onBlur:u.onBlur,onKeydown:u.onKeyDown,onItemClick:u.onItemClick,onItemMouseenter:u.onItemMouseEnter,onItemMousemove:u.onItemMouseMove},null,8,[`id`,`items`,`templates`,`mobileActive`,`aria-activedescendant`,`menuId`,`focusedItemId`,`activeItemPath`,`aria-labelledby`,`aria-label`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`]),r.$slots.end?(y(),w(`div`,t({key:1,class:r.cx(`end`)},r.ptm(`end`)),[l(r.$slots,`end`)],16)):C(``,!0)],16)};var je=L.extend({name:`megamenu`,style:`
    .p-megamenu {
        position: relative;
        display: flex;
        align-items: center;
        background: dt('megamenu.background');
        border: 1px solid dt('megamenu.border.color');
        border-radius: dt('megamenu.border.radius');
        color: dt('megamenu.color');
        gap: dt('megamenu.gap');
    }

    .p-megamenu-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-megamenu-root-list {
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: dt('megamenu.gap');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content {
        border-radius: dt('megamenu.base.item.border.radius');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content > .p-megamenu-item-link {
        padding: dt('megamenu.base.item.padding');
    }

    .p-megamenu-item-content {
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration');
        border-radius: dt('megamenu.item.border.radius');
        color: dt('megamenu.item.color');
    }

    .p-megamenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('megamenu.item.padding');
        gap: dt('megamenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-megamenu-item-label {
        line-height: 1;
    }

    .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.color');
    }

    .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.color');
        font-size: dt('megamenu.submenu.icon.size');
        width: dt('megamenu.submenu.icon.size');
        height: dt('megamenu.submenu.icon.size');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content {
        color: dt('megamenu.item.active.color');
        background: dt('megamenu.item.active.background');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.active.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.active.color');
    }

    .p-megamenu-overlay {
        display: none;
        position: absolute;
        width: auto;
        z-index: 1;
        left: 0;
        min-width: 100%;
        padding: dt('megamenu.overlay.padding');
        background: dt('megamenu.overlay.background');
        color: dt('megamenu.overlay.color');
        border: 1px solid dt('megamenu.overlay.border.color');
        border-radius: dt('megamenu.overlay.border.radius');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        display: block;
    }

    .p-megamenu-submenu {
        margin: 0;
        list-style: none;
        padding: dt('megamenu.submenu.padding');
        min-width: 12.5rem;
        display: flex;
        flex-direction: column;
        gap: dt('megamenu.submenu.gap');
    }

    .p-megamenu-submenu-label {
        padding: dt('megamenu.submenu.label.padding');
        color: dt('megamenu.submenu.label.color');
        font-weight: dt('megamenu.submenu.label.font.weight');
        background: dt('megamenu.submenu.label.background');
    }

    .p-megamenu-separator {
        border-block-start: 1px solid dt('megamenu.separator.border.color');
    }

    .p-megamenu-horizontal {
        align-items: center;
        padding: dt('megamenu.horizontal.orientation.padding');
    }

    .p-megamenu-horizontal .p-megamenu-root-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: dt('megamenu.horizontal.orientation.gap');
    }

    .p-megamenu-horizontal .p-megamenu-end {
        margin-left: auto;
        align-self: center;
    }

    .p-megamenu-horizontal .p-megamenu-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-vertical {
        display: inline-flex;
        min-width: 12.5rem;
        flex-direction: column;
        align-items: stretch;
        padding: dt('megamenu.vertical.orientation.padding');
    }

    .p-megamenu-vertical .p-megamenu-root-list {
        align-items: stretch;
        flex-direction: column;
        gap: dt('megamenu.vertical.orientation.gap');
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        left: 100%;
        top: 0;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 100%;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
        transform: rotate(180deg);
    }

    .p-megamenu-grid {
        display: flex;
    }

    .p-megamenu-col-2,
    .p-megamenu-col-3,
    .p-megamenu-col-4,
    .p-megamenu-col-6,
    .p-megamenu-col-12 {
        flex: 0 0 auto;
        padding: dt('megamenu.overlay.gap');
    }

    .p-megamenu-col-2 {
        width: 16.6667%;
    }

    .p-megamenu-col-3 {
        width: 25%;
    }

    .p-megamenu-col-4 {
        width: 33.3333%;
    }

    .p-megamenu-col-6 {
        width: 50%;
    }

    .p-megamenu-col-12 {
        width: 100%;
    }

    .p-megamenu-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('megamenu.mobile.button.size');
        height: dt('megamenu.mobile.button.size');
        position: relative;
        color: dt('megamenu.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('megamenu.mobile.button.border.radius');
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration'),
            outline-color dt('megamenu.transition.duration'),
            box-shadow dt('megamenu.transition.duration');
        outline-color: transparent;
    }

    .p-megamenu-button:hover {
        color: dt('megamenu.mobile.button.hover.color');
        background: dt('megamenu.mobile.button.hover.background');
    }

    .p-megamenu-button:focus-visible {
        box-shadow: dt('megamenu.mobile.button.focus.ring.shadow');
        outline: dt('megamenu.mobile.button.focus.ring.width') dt('megamenu.mobile.button.focus.ring.style') dt('megamenu.mobile.button.focus.ring.color');
        outline-offset: dt('megamenu.mobile.button.focus.ring.offset');
    }

    .p-megamenu-mobile {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-button {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-root-list {
        position: absolute;
        display: none;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        width: 100%;
        padding: dt('megamenu.submenu.padding');
        gap: dt('megamenu.submenu.gap');
        background: dt('megamenu.overlay.background');
        border: 1px solid dt('megamenu.overlay.border.color');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-mobile .p-megamenu-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-mobile-active .p-megamenu-root-list {
        display: block;
    }

    .p-megamenu-mobile .p-megamenu-root-list .p-megamenu-item {
        width: 100%;
        position: static;
    }

    .p-megamenu-mobile .p-megamenu-overlay {
        position: static;
        border: 0 none;
        border-radius: 0;
        box-shadow: none;
    }

    .p-megamenu-mobile .p-megamenu-grid {
        flex-wrap: wrap;
        overflow: auto;
        max-height: 90%;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        transform: rotate(-180deg);
    }
`,classes:{root:function(e){var t=e.instance;return[`p-megamenu p-component`,{"p-megamenu-mobile":t.queryMatches,"p-megamenu-mobile-active":t.mobileActive,"p-megamenu-horizontal":t.horizontal,"p-megamenu-vertical":t.vertical}]},start:`p-megamenu-start`,button:`p-megamenu-button`,rootList:`p-megamenu-root-list`,submenuLabel:function(e){var t=e.instance,n=e.processedItem;return[`p-megamenu-submenu-label`,{"p-disabled":t.isItemDisabled(n)}]},item:function(e){var t=e.instance,n=e.processedItem;return[`p-megamenu-item`,{"p-megamenu-item-active":t.isItemActive(n),"p-focus":t.isItemFocused(n),"p-disabled":t.isItemDisabled(n)}]},itemContent:`p-megamenu-item-content`,itemLink:`p-megamenu-item-link`,itemIcon:`p-megamenu-item-icon`,itemLabel:`p-megamenu-item-label`,submenuIcon:`p-megamenu-submenu-icon`,overlay:`p-megamenu-overlay`,grid:`p-megamenu-grid`,column:function(e){var t=e.instance,n=e.processedItem,r=t.isItemGroup(n)?n.items.length:0,i;if(t.$parentInstance.queryMatches)i=`p-megamenu-col-12`;else switch(r){case 2:i=`p-megamenu-col-6`;break;case 3:i=`p-megamenu-col-4`;break;case 4:i=`p-megamenu-col-3`;break;case 6:i=`p-megamenu-col-2`;break;default:i=`p-megamenu-col-12`}return i},submenu:`p-megamenu-submenu`,separator:`p-megamenu-separator`,end:`p-megamenu-end`},inlineStyles:{rootList:function(e){return{"max-height":e.props.scrollHeight,overflow:`auto`}}}}),Me={name:`BaseMegaMenu`,extends:R,props:{model:{type:Array,default:null},orientation:{type:String,default:`horizontal`},breakpoint:{type:String,default:`960px`},disabled:{type:Boolean,default:!1},tabindex:{type:Number,default:0},scrollHeight:{type:String,default:`20rem`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:je,provide:function(){return{$pcMegaMenu:this,$parentInstance:this}}},Ne={name:`MegaMenuSub`,hostName:`MegaMenu`,extends:R,emits:[`item-click`,`item-mouseenter`],props:{menuId:{type:String,default:null},focusedItemId:{type:String,default:null},horizontal:{type:Boolean,default:!1},submenu:{type:Object,default:null},mobileActive:{type:Boolean,default:!1},items:{type:Array,default:null},level:{type:Number,default:0},templates:{type:Object,default:null},activeItem:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getSubListId:function(e){return`${this.getItemId(e)}_list`},getSubListKey:function(e){return this.getSubListId(e)},getItemId:function(e){return`${this.menuId}_${e.key}`},getItemKey:function(e){return this.getItemId(e)},getItemProp:function(e,t,n){return e&&e.item?k(e.item[t],n):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},getPTOptions:function(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}})},isItemActive:function(e){return D(this.activeItem)?this.activeItem.key===e.key:!1},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemFocused:function(e){return this.focusedItemId===this.getItemId(e)},isItemGroup:function(e){return D(e.items)},onItemClick:function(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter:function(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},getAriaSetSize:function(){var e=this;return this.items.filter(function(t){return e.isItemVisible(t)&&!e.getItemProp(t,`separator`)}).length},getAriaPosInset:function(e){var t=this;return e-this.items.slice(0,e).filter(function(e){return t.isItemVisible(e)&&t.getItemProp(e,`separator`)}).length+1},getMenuItemProps:function(e,n){return{action:t({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,n,`itemLink`)),icon:t({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,n,`itemIcon`)),label:t({class:this.cx(`label`)},this.getPTOptions(e,n,`label`)),submenuicon:t({class:this.cx(`submenuIcon`)},this.getPTOptions(e,n,`submenuIcon`))}}},components:{AngleRightIcon:H,AngleDownIcon:V},directives:{ripple:U}},Pe=[`tabindex`],Fe=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],Ie=[`onClick`,`onMouseenter`],Le=[`href`,`target`],Re=[`id`];Ne.render=function(e,r,o,l,u,d){var m=n(`MegaMenuSub`,!0),_=i(`ripple`);return y(),w(`ul`,t({class:o.level===0?e.cx(`rootList`):e.cx(`submenu`),tabindex:o.tabindex},o.level===0?e.ptm(`rootList`):e.ptm(`submenu`)),[o.submenu?(y(),w(`li`,t({key:0,class:[e.cx(`submenuLabel`,{submenu:o.submenu}),d.getItemProp(o.submenu,`class`)],style:d.getItemProp(o.submenu,`style`),role:`presentation`},e.ptm(`submenuLabel`)),h(d.getItemLabel(o.submenu)),17)):C(``,!0),(y(!0),w(b,null,c(o.items,function(n,i){return y(),w(b,{key:d.getItemKey(n)},[d.isItemVisible(n)&&!d.getItemProp(n,`separator`)?(y(),w(`li`,t({key:0,id:d.getItemId(n),style:d.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),d.getItemProp(n,`class`)],role:`menuitem`,"aria-label":d.getItemLabel(n),"aria-disabled":d.isItemDisabled(n)||void 0,"aria-expanded":d.isItemGroup(n)?d.isItemActive(n):void 0,"aria-haspopup":d.isItemGroup(n)&&!d.getItemProp(n,`to`)?`menu`:void 0,"aria-level":o.level+1,"aria-setsize":d.getAriaSetSize(),"aria-posinset":d.getAriaPosInset(i)},{ref_for:!0},d.getPTOptions(n,i,`item`),{"data-p-active":d.isItemActive(n),"data-p-focused":d.isItemFocused(n),"data-p-disabled":d.isItemDisabled(n)}),[v(`div`,t({class:e.cx(`itemContent`),onClick:function(e){return d.onItemClick(e,n)},onMouseenter:function(e){return d.onItemMouseEnter(e,n)}},{ref_for:!0},d.getPTOptions(n,i,`itemContent`)),[o.templates.item?(y(),g(s(o.templates.item),{key:1,item:n.item,hasSubmenu:d.isItemGroup(n),label:d.getItemLabel(n),props:d.getMenuItemProps(n,i)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):f((y(),w(`a`,t({key:0,href:d.getItemProp(n,`url`),class:e.cx(`itemLink`),target:d.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},d.getPTOptions(n,i,`itemLink`)),[o.templates.itemicon?(y(),g(s(o.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):d.getItemProp(n,`icon`)?(y(),w(`span`,t({key:1,class:[e.cx(`itemIcon`),d.getItemProp(n,`icon`)]},{ref_for:!0},d.getPTOptions(n,i,`itemIcon`)),null,16)):C(``,!0),v(`span`,t({class:e.cx(`itemLabel`)},{ref_for:!0},d.getPTOptions(n,i,`itemLabel`)),h(d.getItemLabel(n)),17),d.isItemGroup(n)?(y(),w(b,{key:2},[o.templates.submenuicon?(y(),g(s(o.templates.submenuicon),t({key:0,active:d.isItemActive(n),class:e.cx(`submenuIcon`)},{ref_for:!0},d.getPTOptions(n,i,`submenuIcon`)),null,16,[`active`,`class`])):(y(),g(s(o.horizontal||o.mobileActive?`AngleDownIcon`:`AngleRightIcon`),t({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},d.getPTOptions(n,i,`submenuIcon`)),null,16,[`class`]))],64)):C(``,!0)],16,Le)),[[_]])],16,Ie),d.isItemVisible(n)&&d.isItemGroup(n)?(y(),w(`div`,t({key:0,class:e.cx(`overlay`)},{ref_for:!0},e.ptm(`overlay`)),[v(`div`,t({class:e.cx(`grid`)},{ref_for:!0},e.ptm(`grid`)),[(y(!0),w(b,null,c(n.items,function(i){return y(),w(`div`,t({key:d.getItemKey(i),class:e.cx(`column`,{processedItem:n})},{ref_for:!0},e.ptm(`column`)),[(y(!0),w(b,null,c(i,function(t){return y(),g(m,{key:d.getSubListKey(t),id:d.getSubListId(t),style:p(e.sx(`submenu`,!0,{processedItem:n})),role:`menu`,menuId:o.menuId,focusedItemId:o.focusedItemId,submenu:t,items:t.items,templates:o.templates,level:o.level+1,mobileActive:o.mobileActive,pt:e.pt,unstyled:e.unstyled,onItemClick:r[0]||=function(t){return e.$emit(`item-click`,t)},onItemMouseenter:r[1]||=function(t){return e.$emit(`item-mouseenter`,t)}},null,8,[`id`,`style`,`menuId`,`focusedItemId`,`submenu`,`items`,`templates`,`level`,`mobileActive`,`pt`,`unstyled`])}),128))],16)}),128))],16)],16)):C(``,!0)],16,Fe)):C(``,!0),d.isItemVisible(n)&&d.getItemProp(n,`separator`)?(y(),w(`li`,t({key:1,id:d.getItemId(n),class:[e.cx(`separator`),d.getItemProp(n,`class`)],style:d.getItemProp(n,`style`),role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,Re)):C(``,!0)],64)}),128))],16,Pe)};var ze={name:`MegaMenu`,extends:Me,inheritAttrs:!1,emits:[`focus`,`blur`],outsideClickListener:null,resizeListener:null,matchMediaListener:null,container:null,menubar:null,searchTimeout:null,searchValue:null,data:function(){return{mobileActive:!1,focused:!1,focusedItemInfo:{index:-1,key:``,parentKey:``},activeItem:null,dirty:!1,query:null,queryMatches:!1}},watch:{activeItem:function(e){D(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}},mounted:function(){this.bindMatchMediaListener()},beforeUnmount:function(){this.mobileActive=!1,this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()},methods:{getItemProp:function(e,t){return e?k(e[t]):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup:function(e){return D(this.getItemProp(e,`items`))},isItemSeparator:function(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel:function(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup:function(e){return e&&D(e.items)},toggle:function(e){var t=this;this.mobileActive?(this.mobileActive=!1,B.clear(this.menubar),this.hide()):(this.mobileActive=!0,B.set(`menu`,this.menubar,this.$primevue.config.zIndex.menu),setTimeout(function(){t.show()},1)),this.bindOutsideClickListener(),e.preventDefault()},show:function(){this.focusedItemInfo={index:this.findFirstFocusedItemIndex(),level:0,parentKey:``},A(this.menubar)},hide:function(e,t){var n=this;this.mobileActive&&(this.mobileActive=!1,setTimeout(function(){A(n.$refs.menubutton,{preventScroll:!0})},1)),this.activeItem=null,this.focusedItemInfo={index:-1,key:``,parentKey:``},t&&A(this.menubar),this.dirty=!1},onFocus:function(e){if(this.focused=!0,this.focusedItemInfo.index===-1){var t=this.findFirstFocusedItemIndex(),n=this.findVisibleItem(t);this.focusedItemInfo={index:t,key:n.key,parentKey:n.parentKey}}this.$emit(`focus`,e)},onBlur:function(e){this.focused=!1,this.focusedItemInfo={index:-1,key:``,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown:function(e){if(this.disabled)e.preventDefault();else{var t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&P(e.key)&&this.searchItems(e,e.key)}}},onItemChange:function(e){var t=e.processedItem,n=e.isFocus;if(!j(t)){var r=t.index,i=t.key,a=t.parentKey,o=t.items,s=D(o);s&&(this.activeItem=t),this.focusedItemInfo={index:r,key:i,parentKey:a},s&&(this.dirty=!0),n&&A(this.menubar)}},onItemClick:function(e){var t=e.originalEvent,n=e.processedItem,r=this.isProccessedItemGroup(n),i=j(n.parent);if(this.isSelected(n)){var a=n.index,o=n.key,s=n.parentKey;this.activeItem=null,this.focusedItemInfo={index:a,key:o,parentKey:s},this.dirty=!i,this.mobileActive||A(this.menubar,{preventScroll:!0})}else r?this.onItemChange(e):this.hide(t)},onItemMouseEnter:function(e){!this.mobileActive&&this.dirty&&this.onItemChange(e)},menuButtonClick:function(e){this.toggle(e)},menuButtonKeydown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)},onArrowDownKey:function(e){if(this.horizontal){if(D(this.activeItem)&&this.activeItem.key===this.focusedItemInfo.key)this.focusedItemInfo={index:-1,key:``,parentKey:this.activeItem.key};else{var t=this.findVisibleItem(this.focusedItemInfo.index);this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,key:t.key,parentKey:t.parentKey},this.searchValue=``)}}var n=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,n),e.preventDefault()},onArrowUpKey:function(e){if(e.altKey&&this.horizontal){if(this.focusedItemInfo.index!==-1){var t=this.findVisibleItem(this.focusedItemInfo.index);!this.isProccessedItemGroup(t)&&D(this.activeItem)&&(this.focusedItemInfo.index===0?(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key,parentKey:this.activeItem.parentKey},this.activeItem=null):this.changeFocusedItemInfo(e,this.findFirstItemIndex()))}e.preventDefault()}else{var n=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,n),e.preventDefault()}},onArrowLeftKey:function(e){var t=this.findVisibleItem(this.focusedItemInfo.index);if(this.isProccessedItemGroup(t)){if(this.horizontal){var n=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,n)}}else{this.vertical&&D(this.activeItem)&&t.columnIndex===0&&(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key,parentKey:this.activeItem.parentKey},this.activeItem=null);var r=t.columnIndex-1,i=this.visibleItems.findIndex(function(e){return e.columnIndex===r});i!==-1&&this.changeFocusedItemInfo(e,i)}e.preventDefault()},onArrowRightKey:function(e){var t=this.findVisibleItem(this.focusedItemInfo.index);if(this.isProccessedItemGroup(t)){if(this.vertical){if(D(this.activeItem)&&this.activeItem.key===t.key)this.focusedItemInfo={index:-1,key:``,parentKey:this.activeItem.key};else{var n=this.findVisibleItem(this.focusedItemInfo.index);this.isProccessedItemGroup(n)&&(this.onItemChange({originalEvent:e,processedItem:n}),this.focusedItemInfo={index:-1,key:n.key,parentKey:n.parentKey},this.searchValue=``)}}var r=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,r)}else{var i=t.columnIndex+1,a=this.visibleItems.findIndex(function(e){return e.columnIndex===i});a!==-1&&this.changeFocusedItemInfo(e,a)}e.preventDefault()},onHomeKey:function(e){this.changeFocusedItemInfo(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey:function(e){this.changeFocusedItemInfo(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey:function(e){if(this.focusedItemInfo.index!==-1){var t=N(this.menubar,`li[id="${this.focusedItemId}"]`),n=t&&N(t,`a[data-pc-section="itemlink"]`);n?n.click():t&&t.click();var r=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(r)&&this.changeFocusedItemInfo(e,this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey:function(e){this.onEnterKey(e)},onEscapeKey:function(e){D(this.activeItem)&&(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key},this.activeItem=null),e.preventDefault()},onTabKey:function(e){if(this.focusedItemInfo.index!==-1){var t=this.findVisibleItem(this.focusedItemInfo.index);!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},bindOutsideClickListener:function(){var e=this;this.outsideClickListener||(this.outsideClickListener=function(t){var n=e.container&&!e.container.contains(t.target),r=!e.target||e.target!==t.target&&!e.target.contains(t.target);n&&r&&e.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener:function(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener:function(){var e=this;this.resizeListener||(this.resizeListener=function(t){M()||e.hide(t,!0),e.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener:function(){var e=this;if(!this.matchMediaListener){var t=matchMedia(`(max-width: ${this.breakpoint})`);this.query=t,this.queryMatches=t.matches,this.matchMediaListener=function(){e.queryMatches=t.matches,e.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener:function(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched:function(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem:function(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem:function(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected:function(e){return D(this.activeItem)?this.activeItem.key===e.key:!1},findFirstItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidItem(t)})},findLastItemIndex:function(){var e=this;return I(this.visibleItems,function(t){return e.isValidItem(t)})},findNextItemIndex:function(e){var t=this,n=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(function(e){return t.isValidItem(e)}):-1;return n>-1?n+e+1:e},findPrevItemIndex:function(e){var t=this,n=e>0?I(this.visibleItems.slice(0,e),function(e){return t.isValidItem(e)}):-1;return n>-1?n:e},findSelectedItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidSelectedItem(t)})},findFirstFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},findVisibleItem:function(e){return D(this.visibleItems)?this.visibleItems[e]:null},searchItems:function(e,t){var n=this;this.searchValue=(this.searchValue||``)+t;var r=-1,i=!1;return this.focusedItemInfo.index===-1?r=this.visibleItems.findIndex(function(e){return n.isItemMatched(e)}):(r=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}),r=r===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}):r+this.focusedItemInfo.index),r!==-1&&(i=!0),r===-1&&this.focusedItemInfo.index===-1&&(r=this.findFirstFocusedItemIndex()),r!==-1&&this.changeFocusedItemInfo(e,r),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){n.searchValue=``,n.searchTimeout=null},500),i},changeFocusedItemInfo:function(e,t){var n=this.findVisibleItem(t);this.focusedItemInfo.index=t,this.focusedItemInfo.key=D(n)?n.key:``,this.scrollInView()},scrollInView:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1,t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=t===null&&this.queryMatches?this.$refs.menubutton:N(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`})},createProcessedItems:function(e){var t=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:``,a=arguments.length>4?arguments[4]:void 0,o=[];return e&&e.forEach(function(e,s){var c=(i===``?``:i+`_`)+(a===void 0?``:a+`_`)+s,l={item:e,index:s,level:n,key:c,parent:r,parentKey:i,columnIndex:a===void 0?r.columnIndex===void 0?s:r.columnIndex:a};l.items=n===0&&e.items&&e.items.length>0?e.items.map(function(e,r){return t.createProcessedItems(e,n+1,l,c,r)}):t.createProcessedItems(e.items,n+1,l,c),o.push(l)}),o},containerRef:function(e){this.container=e},menubarRef:function(e){this.menubar=e?e.$el:void 0}},computed:{processedItems:function(){return this.createProcessedItems(this.model||[])},visibleItems:function(){var e=D(this.activeItem)?this.activeItem:null;return e&&e.key===this.focusedItemInfo.parentKey?e.items.reduce(function(e,t){return t.forEach(function(t){t.items.forEach(function(t){e.push(t)})}),e},[]):this.processedItems},horizontal:function(){return this.orientation===`horizontal`},vertical:function(){return this.orientation===`vertical`},focusedItemId:function(){return D(this.focusedItemInfo.key)?`${this.$id}_${this.focusedItemInfo.key}`:null}},components:{MegaMenuSub:Ne,BarsIcon:ae}},Be=[`id`],Ve=[`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-label`];ze.render=function(r,i,o,s,c,u){var f=n(`BarsIcon`),h=n(`MegaMenuSub`);return y(),w(`div`,t({ref:u.containerRef,id:r.$id,class:r.cx(`root`)},r.ptmi(`root`)),[r.$slots.start?(y(),w(`div`,t({key:0,class:r.cx(`start`)},r.ptm(`start`)),[l(r.$slots,`start`)],16)):C(``,!0),l(r.$slots,r.$slots.button?`button`:`menubutton`,{id:r.$id,class:a(r.cx(`button`)),toggleCallback:function(e){return u.menuButtonClick(e)}},function(){return[r.model&&r.model.length>0?(y(),w(`a`,t({key:0,ref:`menubutton`,role:`button`,tabindex:`0`,class:r.cx(`button`),"aria-haspopup":!!(r.model.length&&r.model.length>0),"aria-expanded":c.mobileActive,"aria-controls":r.$id,"aria-label":r.$primevue.config.locale.aria?.navigation,onClick:i[0]||=function(e){return u.menuButtonClick(e)},onKeydown:i[1]||=function(e){return u.menuButtonKeydown(e)}},r.ptm(`button`)),[l(r.$slots,r.$slots.buttonicon?`buttonicon`:`menubuttonicon`,{},function(){return[e(f,m(d(r.ptm(`buttonIcon`))),null,16)]})],16,Ve)):C(``,!0)]}),e(h,{ref:u.menubarRef,id:r.$id+`_list`,tabindex:r.disabled?-1:r.tabindex,role:`menubar`,"aria-label":r.ariaLabel,"aria-labelledby":r.ariaLabelledby,"aria-disabled":r.disabled||void 0,"aria-orientation":r.orientation,"aria-activedescendant":c.focused?u.focusedItemId:void 0,menuId:r.$id,focusedItemId:c.focused?u.focusedItemId:void 0,items:u.processedItems,horizontal:u.horizontal,templates:r.$slots,activeItem:c.activeItem,mobileActive:c.mobileActive,level:0,style:p(r.sx(`rootList`)),pt:r.pt,unstyled:r.unstyled,onFocus:u.onFocus,onBlur:u.onBlur,onKeydown:u.onKeyDown,onItemClick:u.onItemClick,onItemMouseenter:u.onItemMouseEnter},null,8,[`id`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-disabled`,`aria-orientation`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`horizontal`,`templates`,`activeItem`,`mobileActive`,`style`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`]),r.$slots.end?(y(),w(`div`,t({key:1,class:r.cx(`end`)},r.ptm(`end`)),[l(r.$slots,`end`)],16)):C(``,!0)],16,Be)};var He=L.extend({name:`contextmenu`,style:`
    .p-contextmenu {
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
        min-width: 12.5rem;
    }

    .p-contextmenu-root-list,
    .p-contextmenu-submenu {
        margin: 0;
        padding: dt('contextmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('contextmenu.list.gap');
    }

    .p-contextmenu-submenu {
        position: absolute;
        display: flex;
        flex-direction: column;
        min-width: 100%;
        z-index: 1;
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
    }

    .p-contextmenu-item {
        position: relative;
    }

    .p-contextmenu-item-content {
        transition:
            background dt('contextmenu.transition.duration'),
            color dt('contextmenu.transition.duration');
        border-radius: dt('contextmenu.item.border.radius');
        color: dt('contextmenu.item.color');
    }

    .p-contextmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('contextmenu.item.padding');
        gap: dt('contextmenu.item.gap');
        user-select: none;
    }

    .p-contextmenu-item-label {
        line-height: 1;
    }

    .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.color');
    }

    .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('contextmenu.submenu.icon.size');
        width: dt('contextmenu.submenu.icon.size');
        height: dt('contextmenu.submenu.icon.size');
    }

    .p-contextmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content {
        color: dt('contextmenu.item.active.color');
        background: dt('contextmenu.item.active.background');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.active.color');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.active.color');
    }

    .p-contextmenu-separator {
        border-block-start: 1px solid dt('contextmenu.separator.border.color');
    }

    .p-contextmenu-mobile .p-contextmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-contextmenu-mobile .p-contextmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-contextmenu-mobile .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`,classes:{root:function(e){return[`p-contextmenu p-component`,{"p-contextmenu-mobile":e.instance.queryMatches}]},rootList:`p-contextmenu-root-list`,item:function(e){var t=e.instance,n=e.processedItem;return[`p-contextmenu-item`,{"p-contextmenu-item-active":t.isItemActive(n),"p-focus":t.isItemFocused(n),"p-disabled":t.isItemDisabled(n)}]},itemContent:`p-contextmenu-item-content`,itemLink:`p-contextmenu-item-link`,itemIcon:`p-contextmenu-item-icon`,itemLabel:`p-contextmenu-item-label`,submenuIcon:`p-contextmenu-submenu-icon`,submenu:`p-contextmenu-submenu`,separator:`p-contextmenu-separator`}}),Ue={name:`BaseContextMenu`,extends:R,props:{model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},global:{type:Boolean,default:!1},breakpoint:{type:String,default:`960px`},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:He,provide:function(){return{$pcContextMenu:this,$parentInstance:this}}},We={name:`ContextMenuSub`,hostName:`ContextMenu`,extends:R,emits:[`item-click`,`item-mouseenter`,`item-mousemove`],props:{items:{type:Array,default:null},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},root:{type:Boolean,default:!1},visible:{type:Boolean,default:!1},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getItemId:function(e){return`${this.menuId}_${e.key}`},getItemKey:function(e){return this.getItemId(e)},getItemProp:function(e,t,n){return e&&e.item?k(e.item[t],n):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},getItemLabelId:function(e){return`${this.menuId}_${e.key}_label`},getPTOptions:function(e,t,n){return this.ptm(e,{context:{item:t.item,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t),index:n}})},isItemActive:function(e){return this.activeItemPath.some(function(t){return t.key===e.key})},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemFocused:function(e){return this.focusedItemId===this.getItemId(e)},isItemGroup:function(e){return D(e.items)},onItemClick:function(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter:function(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove:function(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t,isFocus:!0})},getAriaSetSize:function(){var e=this;return this.items.filter(function(t){return e.isItemVisible(t)&&!e.getItemProp(t,`separator`)}).length},getAriaPosInset:function(e){var t=this;return e-this.items.slice(0,e).filter(function(e){return t.isItemVisible(e)&&t.getItemProp(e,`separator`)}).length+1},onEnter:function(){re(this.$refs.container,this.level)},getMenuItemProps:function(e,n){return{action:t({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,n)),icon:t({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,n)),label:t({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,n)),submenuicon:t({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,n))}}},components:{AngleRightIcon:H},directives:{ripple:U}},Ge=[`tabindex`],Ke=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],qe=[`onClick`,`onMouseenter`,`onMousemove`],Je=[`href`,`target`],Ye=[`id`],Xe=[`id`];We.render=function(e,o,l,u,d,p){var m=n(`AngleRightIcon`),x=n(`ContextMenuSub`,!0),S=i(`ripple`);return y(),g(_,t({name:`p-anchored-overlay`,onEnter:p.onEnter},e.ptm(`menu.transition`)),{default:r(function(){return[l.root||l.visible?(y(),w(`ul`,t({key:0,ref:`container`,tabindex:l.tabindex},e.ptm(`rootList`)),[(y(!0),w(b,null,c(l.items,function(n,r){return y(),w(b,{key:p.getItemKey(n)},[p.isItemVisible(n)&&!p.getItemProp(n,`separator`)?(y(),w(`li`,t({key:0,id:p.getItemId(n),style:p.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),p.getItemProp(n,`class`)],role:`menuitem`,"aria-label":p.getItemLabel(n),"aria-disabled":p.isItemDisabled(n)||void 0,"aria-expanded":p.isItemGroup(n)?p.isItemActive(n):void 0,"aria-haspopup":p.isItemGroup(n)&&!p.getItemProp(n,`to`)?`menu`:void 0,"aria-level":l.level+1,"aria-setsize":p.getAriaSetSize(),"aria-posinset":p.getAriaPosInset(r)},{ref_for:!0},p.getPTOptions(`item`,n,r),{"data-p-active":p.isItemActive(n),"data-p-focused":p.isItemFocused(n),"data-p-disabled":p.isItemDisabled(n)}),[v(`div`,t({class:e.cx(`itemContent`),onClick:function(e){return p.onItemClick(e,n)},onMouseenter:function(e){return p.onItemMouseEnter(e,n)},onMousemove:function(e){return p.onItemMouseMove(e,n)}},{ref_for:!0},p.getPTOptions(`itemContent`,n,r)),[l.templates.item?(y(),g(s(l.templates.item),{key:1,item:n.item,hasSubmenu:!!p.getItemProp(n,`items`),label:p.getItemLabel(n),props:p.getMenuItemProps(n,r)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):f((y(),w(`a`,t({key:0,href:p.getItemProp(n,`url`),class:e.cx(`itemLink`),target:p.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},p.getPTOptions(`itemLink`,n,r)),[l.templates.itemicon?(y(),g(s(l.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):p.getItemProp(n,`icon`)?(y(),w(`span`,t({key:1,class:[e.cx(`itemIcon`),p.getItemProp(n,`icon`)]},{ref_for:!0},p.getPTOptions(`itemIcon`,n,r)),null,16)):C(``,!0),v(`span`,t({id:p.getItemLabelId(n),class:e.cx(`itemLabel`)},{ref_for:!0},p.getPTOptions(`itemLabel`,n,r)),h(p.getItemLabel(n)),17,Ye),p.getItemProp(n,`items`)?(y(),w(b,{key:2},[l.templates.submenuicon?(y(),g(s(l.templates.submenuicon),{key:0,active:p.isItemActive(n),class:a(e.cx(`submenuIcon`))},null,8,[`active`,`class`])):(y(),g(m,t({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},p.getPTOptions(`submenuicon`,n,r)),null,16,[`class`]))],64)):C(``,!0)],16,Je)),[[S]])],16,qe),p.isItemVisible(n)&&p.isItemGroup(n)?(y(),g(x,t({key:0,id:p.getItemId(n)+`_list`,role:`menu`,class:e.cx(`submenu`),menuId:l.menuId,focusedItemId:l.focusedItemId,items:n.items,templates:l.templates,activeItemPath:l.activeItemPath,level:l.level+1,visible:p.isItemActive(n)&&p.isItemGroup(n),pt:e.pt,unstyled:e.unstyled,onItemClick:o[0]||=function(t){return e.$emit(`item-click`,t)},onItemMouseenter:o[1]||=function(t){return e.$emit(`item-mouseenter`,t)},onItemMousemove:o[2]||=function(t){return e.$emit(`item-mousemove`,t)},"aria-labelledby":p.getItemLabelId(n)},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`class`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`level`,`visible`,`pt`,`unstyled`,`aria-labelledby`])):C(``,!0)],16,Ke)):C(``,!0),p.isItemVisible(n)&&p.getItemProp(n,`separator`)?(y(),w(`li`,t({key:1,id:p.getItemId(n),style:p.getItemProp(n,`style`),class:[e.cx(`separator`),p.getItemProp(n,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,Xe)):C(``,!0)],64)}),128))],16,Ge)):C(``,!0)]}),_:1},16,[`onEnter`])};var Ze={name:`ContextMenu`,extends:Ue,inheritAttrs:!1,emits:[`focus`,`blur`,`show`,`hide`,`before-show`,`before-hide`],target:null,outsideClickListener:null,resizeListener:null,documentContextMenuListener:null,matchMediaListener:null,pageX:null,pageY:null,container:null,list:null,data:function(){return{focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],visible:!1,submenuVisible:!1,query:null,queryMatches:!1}},watch:{activeItemPath:function(e){D(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):this.visible||(this.unbindOutsideClickListener(),this.unbindResizeListener())}},mounted:function(){this.bindMatchMediaListener(),this.global&&this.bindDocumentContextMenuListener()},beforeUnmount:function(){this.unbindResizeListener(),this.unbindOutsideClickListener(),this.unbindDocumentContextMenuListener(),this.unbindMatchMediaListener(),this.container&&this.autoZIndex&&B.clear(this.container),this.target=null,this.container=null},methods:{getItemProp:function(e,t){return e?k(e[t]):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup:function(e){return D(this.getItemProp(e,`items`))},isItemSeparator:function(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel:function(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup:function(e){return e&&D(e.items)},toggle:function(e){this.visible?this.hide():this.show(e)},show:function(e){this.$emit(`before-show`),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},A(this.list),this.pageX=e.pageX,this.pageY=e.pageY,this.visible?this.position():this.visible=!0,e.stopPropagation(),e.preventDefault()},hide:function(){this.$emit(`before-hide`),this.visible=!1,this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``}},onFocus:function(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:-1,level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur:function(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.$emit(`blur`,e)},onKeyDown:function(e){var t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&P(e.key)&&this.searchItems(e,e.key)}},onItemChange:function(e,t){var n=e.processedItem,r=e.isFocus;if(!j(n)){var i=n.index,a=n.key,o=n.level,s=n.parentKey,c=n.items,l=D(c),u=this.activeItemPath.filter(function(e){return e.parentKey!==s&&e.parentKey!==a});l&&(u.push(n),this.submenuVisible=!0),this.focusedItemInfo={index:i,level:o,parentKey:s},r&&A(this.list),t===`hover`&&this.queryMatches||(this.activeItemPath=u)}},onItemClick:function(e){var t=e.processedItem,n=this.isProccessedItemGroup(t);if(this.isSelected(t)){var r=t.index,i=t.key,a=t.level,o=t.parentKey;this.activeItemPath=this.activeItemPath.filter(function(e){return i!==e.key&&i.startsWith(e.key)}),this.focusedItemInfo={index:r,level:a,parentKey:o},A(this.list)}else n?this.onItemChange(e):this.hide()},onItemMouseEnter:function(e){this.onItemChange(e,`hover`)},onItemMouseMove:function(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},onArrowDownKey:function(e){var t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()},onArrowUpKey:function(e){if(e.altKey){if(this.focusedItemInfo.index!==-1){var t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.popup&&this.hide(),e.preventDefault()}else{var n=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,n),e.preventDefault()}},onArrowLeftKey:function(e){var t=this,n=this.visibleItems[this.focusedItemInfo.index],r=this.activeItemPath.find(function(e){return e.key===n.parentKey});j(n.parent)||(this.focusedItemInfo={index:-1,parentKey:r?r.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),this.activeItemPath=this.activeItemPath.filter(function(e){return e.parentKey!==t.focusedItemInfo.parentKey}),e.preventDefault()},onArrowRightKey:function(e){var t=this.visibleItems[this.focusedItemInfo.index];this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()},onHomeKey:function(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey:function(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey:function(e){if(this.focusedItemInfo.index!==-1){var t=N(this.list,`li[id="${this.focusedItemIdx}"]`),n=t&&N(t,`[data-pc-section="itemlink"]`);n?n.click():t&&t.click();var r=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(r)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey:function(e){this.onEnterKey(e)},onEscapeKey:function(e){this.hide(),!this.popup&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex()),e.preventDefault()},onTabKey:function(e){if(this.focusedItemInfo.index!==-1){var t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},onEnter:function(e){ee(e,{position:`absolute`}),this.position(),this.autoZIndex&&B.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu)},onAfterEnter:function(){this.bindOutsideClickListener(),this.bindResizeListener(),this.$emit(`show`),A(this.list)},onLeave:function(){this.$emit(`hide`),this.container=null},onAfterLeave:function(e){this.autoZIndex&&B.clear(e),this.unbindOutsideClickListener(),this.unbindResizeListener()},position:function(){var e=this.pageX+1,t=this.pageY+1,n=this.container.offsetParent?this.container.offsetWidth:te(this.container),r=this.container.offsetParent?this.container.offsetHeight:ie(this.container),i=ne(),a=window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0,o=window.scrollX||document.documentElement.scrollLeft||document.body.scrollLeft||0;e+n-o>i.width&&(e-=n),t+r-a>i.height&&(t-=r),e<o&&(e=o),t<a&&(t=a),this.container.style.left=e+`px`,this.container.style.top=t+`px`},bindOutsideClickListener:function(){var e=this;this.outsideClickListener||(this.outsideClickListener=function(t){var n=e.container&&!e.container.contains(t.target),r=!e.visible||!e.target||e.target!==t.target&&!e.target.contains(t.target);n&&r&&e.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener:function(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener:function(){var e=this;this.resizeListener||(this.resizeListener=function(){e.visible&&!M()&&e.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindDocumentContextMenuListener:function(){var e=this;this.documentContextMenuListener||(this.documentContextMenuListener=function(t){t.button===2&&e.show(t)},document.addEventListener(`contextmenu`,this.documentContextMenuListener))},unbindDocumentContextMenuListener:function(){this.documentContextMenuListener&&=(document.removeEventListener(`contextmenu`,this.documentContextMenuListener),null)},bindMatchMediaListener:function(){var e=this;if(!this.matchMediaListener){var t=matchMedia(`(max-width: ${this.breakpoint})`);this.query=t,this.queryMatches=t.matches,this.matchMediaListener=function(){e.queryMatches=t.matches},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener:function(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched:function(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem:function(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem:function(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected:function(e){return this.activeItemPath.some(function(t){return t.key===e.key})},findFirstItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidItem(t)})},findLastItemIndex:function(){var e=this;return I(this.visibleItems,function(t){return e.isValidItem(t)})},findNextItemIndex:function(e){var t=this,n=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(function(e){return t.isValidItem(e)}):-1;return n>-1?n+e+1:e},findPrevItemIndex:function(e){var t=this,n=e>0?I(this.visibleItems.slice(0,e),function(e){return t.isValidItem(e)}):-1;return n>-1?n:e},findSelectedItemIndex:function(){var e=this;return this.visibleItems.findIndex(function(t){return e.isValidSelectedItem(t)})},findFirstFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex:function(){var e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems:function(e,t){var n=this;this.searchValue=(this.searchValue||``)+t;var r=-1,i=!1;return this.focusedItemInfo.index===-1?r=this.visibleItems.findIndex(function(e){return n.isItemMatched(e)}):(r=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}),r=r===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(function(e){return n.isItemMatched(e)}):r+this.focusedItemInfo.index),r!==-1&&(i=!0),r===-1&&this.focusedItemInfo.index===-1&&(r=this.findFirstFocusedItemIndex()),r!==-1&&this.changeFocusedItemIndex(e,r),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){n.searchValue=``,n.searchTimeout=null},500),i},changeFocusedItemIndex:function(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1,t=e===-1?this.focusedItemIdx:`${this.$id}_${e}`,n=N(this.list,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems:function(e){var t=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:``,a=[];return e&&e.forEach(function(e,o){var s=(i===``?``:i+`_`)+o,c={item:e,index:o,level:n,key:s,parent:r,parentKey:i};c.items=t.createProcessedItems(e.items,n+1,c,s),a.push(c)}),a},containerRef:function(e){this.container=e},listRef:function(e){this.list=e?e.$el:void 0}},computed:{processedItems:function(){return this.createProcessedItems(this.model||[])},visibleItems:function(){var e=this,t=this.activeItemPath.find(function(t){return t.key===e.focusedItemInfo.parentKey});return t?t.items:this.processedItems},focusedItemIdx:function(){return this.focusedItemInfo.index===-1?null:`${this.$id}${D(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{ContextMenuSub:We,Portal:le}};Ze.render=function(i,o,s,c,l,u){var d=n(`ContextMenuSub`),f=n(`Portal`);return y(),g(f,{appendTo:i.appendTo},{default:r(function(){return[e(_,t({name:`p-anchored-overlay`,onEnter:u.onEnter,onAfterEnter:u.onAfterEnter,onLeave:u.onLeave,onAfterLeave:u.onAfterLeave},i.ptm(`transition`)),{default:r(function(){return[l.visible?(y(),w(`div`,t({key:0,ref:u.containerRef,class:i.cx(`root`)},i.ptmi(`root`)),[e(d,{ref:u.listRef,id:i.$id+`_list`,class:a(i.cx(`rootList`)),role:`menubar`,root:!0,tabindex:i.tabindex,"aria-orientation":`vertical`,"aria-activedescendant":l.focused?u.focusedItemIdx:void 0,menuId:i.$id,focusedItemId:l.focused?u.focusedItemIdx:void 0,items:u.processedItems,templates:i.$slots,activeItemPath:l.activeItemPath,"aria-labelledby":i.ariaLabelledby,"aria-label":i.ariaLabel,level:0,visible:l.submenuVisible,pt:i.pt,unstyled:i.unstyled,onFocus:u.onFocus,onBlur:u.onBlur,onKeydown:u.onKeyDown,onItemClick:u.onItemClick,onItemMouseenter:u.onItemMouseEnter,onItemMousemove:u.onItemMouseMove},null,8,[`id`,`class`,`tabindex`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`aria-labelledby`,`aria-label`,`visible`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`])],16)):C(``,!0)]}),_:1},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]}),_:1},8,[`appendTo`])};var Qe=L.extend({name:`breadcrumb`,style:`
    .p-breadcrumb {
        background: dt('breadcrumb.background');
        padding: dt('breadcrumb.padding');
        overflow-x: auto;
    }

    .p-breadcrumb-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: dt('breadcrumb.gap');
    }

    .p-breadcrumb-separator {
        display: flex;
        align-items: center;
        color: dt('breadcrumb.separator.color');
    }

    .p-breadcrumb-separator-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-breadcrumb::-webkit-scrollbar {
        display: none;
    }

    .p-breadcrumb-item-link {
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: dt('breadcrumb.item.gap');
        transition:
            background dt('breadcrumb.transition.duration'),
            color dt('breadcrumb.transition.duration'),
            outline-color dt('breadcrumb.transition.duration'),
            box-shadow dt('breadcrumb.transition.duration');
        border-radius: dt('breadcrumb.item.border.radius');
        outline-color: transparent;
        color: dt('breadcrumb.item.color');
    }

    .p-breadcrumb-item-link:focus-visible {
        box-shadow: dt('breadcrumb.item.focus.ring.shadow');
        outline: dt('breadcrumb.item.focus.ring.width') dt('breadcrumb.item.focus.ring.style') dt('breadcrumb.item.focus.ring.color');
        outline-offset: dt('breadcrumb.item.focus.ring.offset');
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-label {
        color: dt('breadcrumb.item.hover.color');
    }

    .p-breadcrumb-item-label {
        transition: inherit;
    }

    .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.color');
        transition: inherit;
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.hover.color');
    }
`,classes:{root:`p-breadcrumb p-component`,list:`p-breadcrumb-list`,homeItem:`p-breadcrumb-home-item`,separator:`p-breadcrumb-separator`,separatorIcon:`p-breadcrumb-separator-icon`,item:function(e){return[`p-breadcrumb-item`,{"p-disabled":e.instance.disabled()}]},itemLink:`p-breadcrumb-item-link`,itemIcon:`p-breadcrumb-item-icon`,itemLabel:`p-breadcrumb-item-label`}}),$e={name:`BaseBreadcrumb`,extends:R,props:{model:{type:Array,default:null},home:{type:null,default:null}},style:Qe,provide:function(){return{$pcBreadcrumb:this,$parentInstance:this}}},et={name:`BreadcrumbItem`,hostName:`Breadcrumb`,extends:R,props:{item:null,templates:null,index:null},methods:{onClick:function(e){this.item.command&&this.item.command({originalEvent:e,item:this.item})},visible:function(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled:function(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label:function(){return typeof this.item.label==`function`?this.item.label():this.item.label},isCurrentUrl:function(){var e=this.item,t=e.to,n=e.url,r=typeof window<`u`?window.location.pathname:``;return t===r||n===r?`page`:void 0}},computed:{ptmOptions:function(){return{context:{item:this.item,index:this.index}}},getMenuItemProps:function(){var e=this;return{action:t({class:this.cx(`itemLink`),"aria-current":this.isCurrentUrl(),onClick:function(t){return e.onClick(t)}},this.ptm(`itemLink`,this.ptmOptions)),icon:t({class:[this.cx(`icon`),this.item.icon]},this.ptm(`icon`,this.ptmOptions)),label:t({class:this.cx(`label`)},this.ptm(`label`,this.ptmOptions))}}}},tt=[`href`,`target`,`aria-current`];et.render=function(e,n,r,i,o,c){return c.visible()?(y(),w(`li`,t({key:0,class:[e.cx(`item`),r.item.class]},e.ptm(`item`,c.ptmOptions)),[r.templates.item?(y(),g(s(r.templates.item),{key:1,item:r.item,label:c.label(),props:c.getMenuItemProps},null,8,[`item`,`label`,`props`])):(y(),w(`a`,t({key:0,href:r.item.url||`#`,class:e.cx(`itemLink`),target:r.item.target,"aria-current":c.isCurrentUrl(),onClick:n[0]||=function(){return c.onClick&&c.onClick.apply(c,arguments)}},e.ptm(`itemLink`,c.ptmOptions)),[r.templates&&r.templates.itemicon?(y(),g(s(r.templates.itemicon),{key:0,item:r.item,class:a(e.cx(`itemIcon`,c.ptmOptions))},null,8,[`item`,`class`])):r.item.icon?(y(),w(`span`,t({key:1,class:[e.cx(`itemIcon`),r.item.icon]},e.ptm(`itemIcon`,c.ptmOptions)),null,16)):C(``,!0),r.item.label?(y(),w(`span`,t({key:2,class:e.cx(`itemLabel`)},e.ptm(`itemLabel`,c.ptmOptions)),h(c.label()),17)):C(``,!0)],16,tt))],16)):C(``,!0)};var nt={name:`Breadcrumb`,extends:$e,inheritAttrs:!1,components:{BreadcrumbItem:et,ChevronRightIcon:W}};nt.render=function(r,i,a,o,s,u){var d=n(`BreadcrumbItem`),f=n(`ChevronRightIcon`);return y(),w(`nav`,t({class:r.cx(`root`)},r.ptmi(`root`)),[v(`ol`,t({class:r.cx(`list`)},r.ptm(`list`)),[r.home?(y(),g(d,t({key:0,item:r.home,class:r.cx(`homeItem`),templates:r.$slots,pt:r.pt,unstyled:r.unstyled},r.ptm(`homeItem`)),null,16,[`item`,`class`,`templates`,`pt`,`unstyled`])):C(``,!0),(y(!0),w(b,null,c(r.model,function(n,i){return y(),w(b,{key:n.label+`_`+i},[r.home||i!==0?(y(),w(`li`,t({key:0,class:r.cx(`separator`)},{ref_for:!0},r.ptm(`separator`)),[l(r.$slots,`separator`,{},function(){return[e(f,t({"aria-hidden":`true`,class:r.cx(`separatorIcon`)},{ref_for:!0},r.ptm(`separatorIcon`)),null,16,[`class`])]})],16)):C(``,!0),e(d,{item:n,index:i,templates:r.$slots,pt:r.pt,unstyled:r.unstyled},null,8,[`item`,`index`,`templates`,`pt`,`unstyled`])],64)}),128))],16)],16)};var rt=L.extend({name:`panelmenu`,style:`
    .p-panelmenu {
        display: flex;
        flex-direction: column;
        gap: dt('panelmenu.gap');
    }

    .p-panelmenu-panel {
        background: dt('panelmenu.panel.background');
        border-width: dt('panelmenu.panel.border.width');
        border-style: solid;
        border-color: dt('panelmenu.panel.border.color');
        color: dt('panelmenu.panel.color');
        border-radius: dt('panelmenu.panel.border.radius');
        padding: dt('panelmenu.panel.padding');
    }

    .p-panelmenu-panel:first-child {
        border-width: dt('panelmenu.panel.first.border.width');
        border-start-start-radius: dt('panelmenu.panel.first.top.border.radius');
        border-start-end-radius: dt('panelmenu.panel.first.top.border.radius');
    }

    .p-panelmenu-panel:last-child {
        border-width: dt('panelmenu.panel.last.border.width');
        border-end-start-radius: dt('panelmenu.panel.last.bottom.border.radius');
        border-end-end-radius: dt('panelmenu.panel.last.bottom.border.radius');
    }

    .p-panelmenu-header {
        outline: 0 none;
    }

    .p-panelmenu-header-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        outline-color: transparent;
        color: dt('panelmenu.item.color');
    }

    .p-panelmenu-header-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        position: relative;
        text-decoration: none;
        color: inherit;
    }

    .p-panelmenu-header-icon,
    .p-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.color');
    }

    .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.color');
    }

    .p-panelmenu-submenu-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content .p-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover .p-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-submenu {
        margin: 0;
        padding: 0 0 0 dt('panelmenu.submenu.indent');
        outline: 0;
        list-style: none;
    }

    .p-panelmenu-submenu:dir(rtl) {
        padding: 0 dt('panelmenu.submenu.indent') 0 0;
    }

    .p-panelmenu-item-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        text-decoration: none;
        color: inherit;
        position: relative;
        overflow: hidden;
    }

    .p-panelmenu-item-label {
        line-height: 1;
    }

    .p-panelmenu-item-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        color: dt('panelmenu.item.color');
        outline-color: transparent;
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content .p-panelmenu-item-icon {
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover .p-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panelmenu-content-wrapper {
        min-height: 0;
    }
`,classes:{root:`p-panelmenu p-component`,panel:`p-panelmenu-panel`,header:function(e){var t=e.instance,n=e.item;return[`p-panelmenu-header`,{"p-panelmenu-header-active":t.isItemActive(n)&&!!n.items,"p-disabled":t.isItemDisabled(n)}]},headerContent:`p-panelmenu-header-content`,headerLink:`p-panelmenu-header-link`,headerIcon:`p-panelmenu-header-icon`,headerLabel:`p-panelmenu-header-label`,contentContainer:`p-panelmenu-content-container`,contentWrapper:`p-panelmenu-content-wrapper`,content:`p-panelmenu-content`,rootList:`p-panelmenu-root-list`,item:function(e){var t=e.instance,n=e.processedItem;return[`p-panelmenu-item`,{"p-focus":t.isItemFocused(n),"p-disabled":t.isItemDisabled(n)}]},itemContent:`p-panelmenu-item-content`,itemLink:`p-panelmenu-item-link`,itemIcon:`p-panelmenu-item-icon`,itemLabel:`p-panelmenu-item-label`,submenuIcon:`p-panelmenu-submenu-icon`,submenu:`p-panelmenu-submenu`,separator:`p-menuitem-separator`}}),it={name:`BasePanelMenu`,extends:R,props:{model:{type:Array,default:null},expandedKeys:{type:Object,default:null},multiple:{type:Boolean,default:!1},tabindex:{type:Number,default:0}},style:rt,provide:function(){return{$pcPanelMenu:this,$parentInstance:this}}},at={name:`PanelMenuSub`,hostName:`PanelMenu`,extends:R,emits:[`item-toggle`,`item-mousemove`],props:{panelId:{type:String,default:null},focusedItemId:{type:String,default:null},items:{type:Array,default:null},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:-1}},methods:{getItemId:function(e){return`${this.panelId}_${e.key}`},getItemKey:function(e){return this.getItemId(e)},getItemProp:function(e,t,n){return e&&e.item?k(e.item[t],n):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},getPTOptions:function(e,t,n){return this.ptm(e,{context:{item:t.item,index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive:function(e){return this.activeItemPath.some(function(t){return t.key===e.key})},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemFocused:function(e){return this.focusedItemId===this.getItemId(e)},isItemGroup:function(e){return D(e.items)},onItemClick:function(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-toggle`,{processedItem:t,expanded:!this.isItemActive(t)})},onItemToggle:function(e){this.$emit(`item-toggle`,e)},onItemMouseMove:function(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaSetSize:function(){var e=this;return this.items.filter(function(t){return e.isItemVisible(t)&&!e.getItemProp(t,`separator`)}).length},getAriaPosInset:function(e){var t=this;return e-this.items.slice(0,e).filter(function(e){return t.isItemVisible(e)&&t.getItemProp(e,`separator`)}).length+1},getMenuItemProps:function(e,n){return{action:t({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,n)),icon:t({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,n)),label:t({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,n)),submenuicon:t({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,n))}}},components:{ChevronRightIcon:W,ChevronDownIcon:ue},directives:{ripple:U}},ot=[`tabindex`],st=[`id`,`aria-label`,`aria-expanded`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-focused`,`data-p-disabled`],ct=[`onClick`,`onMousemove`],lt=[`href`,`target`];at.render=function(o,l,u,d,p,m){var x=n(`PanelMenuSub`,!0),T=i(`ripple`);return y(),w(`ul`,{class:a(o.cx(`submenu`)),tabindex:u.tabindex},[(y(!0),w(b,null,c(u.items,function(n,i){return y(),w(b,{key:m.getItemKey(n)},[m.isItemVisible(n)&&!m.getItemProp(n,`separator`)?(y(),w(`li`,t({key:0,id:m.getItemId(n),class:[o.cx(`item`,{processedItem:n}),m.getItemProp(n,`class`)],style:m.getItemProp(n,`style`),role:`treeitem`,"aria-label":m.getItemLabel(n),"aria-expanded":m.isItemGroup(n)?m.isItemActive(n):void 0,"aria-level":u.level+1,"aria-setsize":m.getAriaSetSize(),"aria-posinset":m.getAriaPosInset(i)},{ref_for:!0},m.getPTOptions(`item`,n,i),{"data-p-focused":m.isItemFocused(n),"data-p-disabled":m.isItemDisabled(n)}),[v(`div`,t({class:o.cx(`itemContent`),onClick:function(e){return m.onItemClick(e,n)},onMousemove:function(e){return m.onItemMouseMove(e,n)}},{ref_for:!0},m.getPTOptions(`itemContent`,n,i)),[u.templates.item?(y(),g(s(u.templates.item),{key:1,item:n.item,root:!1,active:m.isItemActive(n),hasSubmenu:m.isItemGroup(n),label:m.getItemLabel(n),props:m.getMenuItemProps(n,i)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):f((y(),w(`a`,t({key:0,href:m.getItemProp(n,`url`),class:o.cx(`itemLink`),target:m.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},m.getPTOptions(`itemLink`,n,i)),[m.isItemGroup(n)?(y(),w(b,{key:0},[u.templates.submenuicon?(y(),g(s(u.templates.submenuicon),t({key:0,class:o.cx(`submenuIcon`),active:m.isItemActive(n)},{ref_for:!0},m.getPTOptions(`submenuIcon`,n,i)),null,16,[`class`,`active`])):(y(),g(s(m.isItemActive(n)?`ChevronDownIcon`:`ChevronRightIcon`),t({key:1,class:o.cx(`submenuIcon`)},{ref_for:!0},m.getPTOptions(`submenuIcon`,n,i)),null,16,[`class`]))],64)):C(``,!0),u.templates.itemicon?(y(),g(s(u.templates.itemicon),{key:1,item:n.item,class:a(o.cx(`itemIcon`))},null,8,[`item`,`class`])):m.getItemProp(n,`icon`)?(y(),w(`span`,t({key:2,class:[o.cx(`itemIcon`),m.getItemProp(n,`icon`)]},{ref_for:!0},m.getPTOptions(`itemIcon`,n,i)),null,16)):C(``,!0),v(`span`,t({class:o.cx(`itemLabel`)},{ref_for:!0},m.getPTOptions(`itemLabel`,n,i)),h(m.getItemLabel(n)),17)],16,lt)),[[T]])],16,ct),e(_,t({name:`p-collapsible`},{ref_for:!0},o.ptm(`transition`)),{default:r(function(){return[f(v(`div`,t({class:o.cx(`contentContainer`)},{ref_for:!0},o.ptm(`contentContainer`)),[v(`div`,t({class:o.cx(`contentWrapper`)},{ref_for:!0},o.ptm(`contentWrapper`)),[m.isItemVisible(n)&&m.isItemGroup(n)?(y(),g(x,t({key:0,id:m.getItemId(n)+`_list`,role:`group`,panelId:u.panelId,focusedItemId:u.focusedItemId,items:n.items,level:u.level+1,templates:u.templates,activeItemPath:u.activeItemPath,onItemToggle:m.onItemToggle,onItemMousemove:l[0]||=function(e){return o.$emit(`item-mousemove`,e)},pt:o.pt,unstyled:o.unstyled},{ref_for:!0},o.ptm(`submenu`)),null,16,[`id`,`panelId`,`focusedItemId`,`items`,`level`,`templates`,`activeItemPath`,`onItemToggle`,`pt`,`unstyled`])):C(``,!0)],16)],16),[[S,m.isItemActive(n)]])]}),_:2},1040)],16,st)):C(``,!0),m.isItemVisible(n)&&m.getItemProp(n,`separator`)?(y(),w(`li`,t({key:1,style:m.getItemProp(n,`style`),class:[o.cx(`separator`),m.getItemProp(n,`class`)],role:`separator`},{ref_for:!0},o.ptm(`separator`)),null,16)):C(``,!0)],64)}),128))],10,ot)};function ut(e,t){return ht(e)||mt(e,t)||ft(e,t)||dt()}function dt(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ft(e,t){if(e){if(typeof e==`string`)return pt(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?pt(e,t):void 0}}function pt(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function mt(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t!==0)for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function ht(e){if(Array.isArray(e))return e}var gt={name:`PanelMenuList`,hostName:`PanelMenu`,extends:R,emits:[`item-toggle`,`header-focus`],props:{panelId:{type:String,default:null},items:{type:Array,default:null},templates:{type:Object,default:null},expandedKeys:{type:Object,default:null}},searchTimeout:null,searchValue:null,data:function(){return{focused:!1,focusedItem:null,activeItemPath:[]}},watch:{expandedKeys:function(e){this.autoUpdateActiveItemPath(e)}},created:function(){this.autoUpdateActiveItemPath(this.expandedKeys)},methods:{getItemProp:function(e,t){return e&&e.item?k(e.item[t]):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemActive:function(e){return this.activeItemPath.some(function(t){return t.key===e.parentKey})},isItemGroup:function(e){return D(e.items)},onFocus:function(e){this.focused=!0,this.focusedItem=this.focusedItem||(this.isElementInPanel(e,e.relatedTarget)?this.findFirstItem():this.findLastItem())},onBlur:function(){this.focused=!1,this.focusedItem=null,this.searchValue=``},onKeyDown:function(e){var t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:case`Tab`:case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&P(e.key)&&this.searchItems(e,e.key)}},onArrowDownKey:function(e){var t=D(this.focusedItem)?this.findNextItem(this.focusedItem):this.findFirstItem();this.changeFocusedItem({originalEvent:e,processedItem:t,focusOnNext:!0}),e.preventDefault()},onArrowUpKey:function(e){var t=D(this.focusedItem)?this.findPrevItem(this.focusedItem):this.findLastItem();this.changeFocusedItem({originalEvent:e,processedItem:t,selfCheck:!0}),e.preventDefault()},onArrowLeftKey:function(e){var t=this;D(this.focusedItem)&&(this.activeItemPath.some(function(e){return e.key===t.focusedItem.key})?this.activeItemPath=this.activeItemPath.filter(function(e){return e.key!==t.focusedItem.key}):this.focusedItem=D(this.focusedItem.parent)?this.focusedItem.parent:this.focusedItem,e.preventDefault())},onArrowRightKey:function(e){var t=this;D(this.focusedItem)&&(this.isItemGroup(this.focusedItem)&&(this.activeItemPath.some(function(e){return e.key===t.focusedItem.key})?this.onArrowDownKey(e):(this.activeItemPath=this.activeItemPath.filter(function(e){return e.parentKey!==t.focusedItem.parentKey}),this.activeItemPath.push(this.focusedItem))),e.preventDefault())},onHomeKey:function(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findFirstItem(),allowHeaderFocus:!1}),e.preventDefault()},onEndKey:function(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findLastItem(),focusOnNext:!0,allowHeaderFocus:!1}),e.preventDefault()},onEnterKey:function(e){if(D(this.focusedItem)){var t=N(this.$el,`li[id="${this.focusedItemId}"]`),n=t&&(N(t,`[data-pc-section="itemlink"]`)||N(t,`a,button`));n?n.click():t&&t.click()}e.preventDefault()},onSpaceKey:function(e){this.onEnterKey(e)},onItemToggle:function(e){var t=e.processedItem,n=e.expanded;this.expandedKeys?this.$emit(`item-toggle`,{item:t.item,expanded:n}):(this.activeItemPath=this.activeItemPath.filter(function(e){return e.parentKey!==t.parentKey}),n&&this.activeItemPath.push(t)),this.focusedItem=t,A(this.$el)},onItemMouseMove:function(e){this.focused&&(this.focusedItem=e.processedItem)},isElementInPanel:function(e,t){var n=e.currentTarget.closest(`[data-pc-section="panel"]`);return n&&n.contains(t)},isItemMatched:function(e){return this.isValidItem(e)&&this.getItemLabel(e)?.toLocaleLowerCase(this.searchLocale).startsWith(this.searchValue.toLocaleLowerCase(this.searchLocale))},isVisibleItem:function(e){return!!e&&(e.level===0||this.isItemActive(e))&&this.isItemVisible(e)},isValidItem:function(e){return!!e&&!this.isItemDisabled(e)&&!this.getItemProp(e,`separator`)},findFirstItem:function(){var e=this;return this.visibleItems.find(function(t){return e.isValidItem(t)})},findLastItem:function(){var e=this;return F(this.visibleItems,function(t){return e.isValidItem(t)})},findNextItem:function(e){var t=this,n=this.visibleItems.findIndex(function(t){return t.key===e.key});return(n<this.visibleItems.length-1?this.visibleItems.slice(n+1).find(function(e){return t.isValidItem(e)}):void 0)||e},findPrevItem:function(e){var t=this,n=this.visibleItems.findIndex(function(t){return t.key===e.key});return(n>0?F(this.visibleItems.slice(0,n),function(e){return t.isValidItem(e)}):void 0)||e},searchItems:function(e,t){var n=this;this.searchValue=(this.searchValue||``)+t;var r=null,i=!1;if(D(this.focusedItem)){var a=this.visibleItems.findIndex(function(e){return e.key===n.focusedItem.key});r=this.visibleItems.slice(a).find(function(e){return n.isItemMatched(e)}),r=j(r)?this.visibleItems.slice(0,a).find(function(e){return n.isItemMatched(e)}):r}else r=this.visibleItems.find(function(e){return n.isItemMatched(e)});return D(r)&&(i=!0),j(r)&&j(this.focusedItem)&&(r=this.findFirstItem()),D(r)&&this.changeFocusedItem({originalEvent:e,processedItem:r,allowHeaderFocus:!1}),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){n.searchValue=``,n.searchTimeout=null},500),i},changeFocusedItem:function(e){var t=e.originalEvent,n=e.processedItem,r=e.focusOnNext,i=e.selfCheck,a=e.allowHeaderFocus,o=a===void 0||a;D(this.focusedItem)&&this.focusedItem.key!==n.key?(this.focusedItem=n,this.scrollInView()):o&&this.$emit(`header-focus`,{originalEvent:t,focusOnNext:r,selfCheck:i})},scrollInView:function(){var e=N(this.$el,`li[id="${this.focusedItemId}"]`);e&&e.scrollIntoView&&e.scrollIntoView({block:`nearest`,inline:`start`})},autoUpdateActiveItemPath:function(e){var t=this;this.activeItemPath=Object.entries(e||{}).reduce(function(e,n){var r=ut(n,2),i=r[0];if(r[1]){var a=t.findProcessedItemByItemKey(i);a&&e.push(a)}return e},[])},findProcessedItemByItemKey:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;if(t||=n===0&&this.processedItems,!t)return null;for(var r=0;r<t.length;r++){var i=t[r];if(this.getItemProp(i,`key`)===e)return i;var a=this.findProcessedItemByItemKey(e,i.items,n+1);if(a)return a}},createProcessedItems:function(e){var t=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:``,a=[];return e&&e.forEach(function(e,o){var s=(i===``?``:i+`_`)+o,c={item:e,index:o,level:n,key:s,parent:r,parentKey:i};c.items=t.createProcessedItems(e.items,n+1,c,s),a.push(c)}),a},flatItems:function(e){var t=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[];return e&&e.forEach(function(e){t.isVisibleItem(e)&&(n.push(e),t.flatItems(e.items,n))}),n}},computed:{processedItems:function(){return this.createProcessedItems(this.items||[])},visibleItems:function(){return this.flatItems(this.processedItems)},focusedItemId:function(){return D(this.focusedItem)?`${this.panelId}_${this.focusedItem.key}`:null}},components:{PanelMenuSub:at}};gt.render=function(e,r,i,a,o,s){var c=n(`PanelMenuSub`);return y(),g(c,t({id:i.panelId+`_list`,class:e.cx(`rootList`),role:`tree`,tabindex:-1,"aria-activedescendant":o.focused?s.focusedItemId:void 0,panelId:i.panelId,focusedItemId:o.focused?s.focusedItemId:void 0,items:s.processedItems,templates:i.templates,activeItemPath:o.activeItemPath,onFocus:s.onFocus,onBlur:s.onBlur,onKeydown:s.onKeyDown,onItemToggle:s.onItemToggle,onItemMousemove:s.onItemMouseMove,pt:e.pt,unstyled:e.unstyled},e.ptm(`rootList`)),null,16,[`id`,`class`,`aria-activedescendant`,`panelId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`onFocus`,`onBlur`,`onKeydown`,`onItemToggle`,`onItemMousemove`,`pt`,`unstyled`])};function Z(e){"@babel/helpers - typeof";return Z=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Z(e)}function _t(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function vt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?_t(Object(n),!0).forEach(function(t){yt(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_t(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function yt(e,t,n){return(t=bt(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function bt(e){var t=xt(e,`string`);return Z(t)==`symbol`?t:t+``}function xt(e,t){if(Z(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(Z(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var St={name:`PanelMenu`,extends:it,inheritAttrs:!1,emits:[`update:expandedKeys`,`panel-open`,`panel-close`],data:function(){return{activeItem:null,activeItems:[]}},methods:{getItemProp:function(e,t){return e?k(e[t]):void 0},getItemLabel:function(e){return this.getItemProp(e,`label`)},getPTOptions:function(e,t,n){return this.ptm(e,{context:{index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive:function(e){return this.expandedKeys?this.expandedKeys[this.getItemProp(e,`key`)]:this.multiple?this.activeItems.some(function(t){return z(e,t)}):z(e,this.activeItem)},isItemVisible:function(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled:function(e){return this.getItemProp(e,`disabled`)},isItemFocused:function(e){return z(e,this.activeItem)},isItemGroup:function(e){return D(e.items)},getPanelId:function(e){return`${this.$id}_${e}`},getPanelKey:function(e){return this.getPanelId(e)},getHeaderId:function(e){return`${this.getPanelId(e)}_header`},getContentId:function(e){return`${this.getPanelId(e)}_content`},onHeaderClick:function(e,t){this.isItemDisabled(t)?e.preventDefault():(t.command&&t.command({originalEvent:e,item:t}),this.changeActiveItem(e,t),A(e.currentTarget))},onHeaderKeyDown:function(e,t){switch(e.code){case`ArrowDown`:this.onHeaderArrowDownKey(e);break;case`ArrowUp`:this.onHeaderArrowUpKey(e);break;case`Home`:this.onHeaderHomeKey(e);break;case`End`:this.onHeaderEndKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onHeaderEnterKey(e,t)}},onHeaderArrowDownKey:function(e){var t=E(e.currentTarget,`data-p-active`)===!0?N(e.currentTarget.nextElementSibling,`[data-pc-section="rootlist"]`):null;t?A(t):this.updateFocusedHeader({originalEvent:e,focusOnNext:!0}),e.preventDefault()},onHeaderArrowUpKey:function(e){var t=this.findPrevHeader(e.currentTarget.parentElement)||this.findLastHeader(),n=E(t,`data-p-active`)===!0?N(t.nextElementSibling,`[data-pc-section="rootlist"]`):null;n?A(n):this.updateFocusedHeader({originalEvent:e,focusOnNext:!1}),e.preventDefault()},onHeaderHomeKey:function(e){this.changeFocusedHeader(e,this.findFirstHeader()),e.preventDefault()},onHeaderEndKey:function(e){this.changeFocusedHeader(e,this.findLastHeader()),e.preventDefault()},onHeaderEnterKey:function(e,t){var n=N(e.currentTarget,`[data-pc-section="headerlink"]`);n?n.click():this.onHeaderClick(e,t),e.preventDefault()},findNextHeader:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1]?e:e.nextElementSibling,n=N(t,`[data-pc-section="header"]`);return n?E(n,`data-p-disabled`)?this.findNextHeader(n.parentElement):n:null},findPrevHeader:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1]?e:e.previousElementSibling,n=N(t,`[data-pc-section="header"]`);return n?E(n,`data-p-disabled`)?this.findPrevHeader(n.parentElement):n:null},findFirstHeader:function(){return this.findNextHeader(this.$el.firstElementChild,!0)},findLastHeader:function(){return this.findPrevHeader(this.$el.lastElementChild,!0)},updateFocusedHeader:function(e){var t=e.originalEvent,n=e.focusOnNext,r=e.selfCheck,i=t.currentTarget.closest(`[data-pc-section="panel"]`),a=r?N(i,`[data-pc-section="header"]`):n?this.findNextHeader(i):this.findPrevHeader(i);a?this.changeFocusedHeader(t,a):n?this.onHeaderHomeKey(t):this.onHeaderEndKey(t)},changeActiveItem:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(!this.isItemDisabled(t)){var r=this.isItemActive(t),i=r?`panel-close`:`panel-open`;this.activeItem=n?t:this.activeItem&&z(t,this.activeItem)?null:t,this.multiple&&(this.activeItems.some(function(e){return z(t,e)})?this.activeItems=this.activeItems.filter(function(e){return!z(t,e)}):this.activeItems.push(t)),this.changeExpandedKeys({item:t,expanded:!r}),this.$emit(i,{originalEvent:e,item:t})}},changeExpandedKeys:function(e){var t=e.item,n=e.expanded,r=n!==void 0&&n;if(this.expandedKeys){var i=vt({},this.expandedKeys);r?i[t.key]=!0:delete i[t.key],this.$emit(`update:expandedKeys`,i)}},changeFocusedHeader:function(e,t){t&&A(t)},getMenuItemProps:function(e,n){return{icon:t({class:[this.cx(`headerIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`headerIcon`,e,n)),label:t({class:this.cx(`headerLabel`)},this.getPTOptions(`headerLabel`,e,n))}}},components:{PanelMenuList:gt,ChevronRightIcon:W,ChevronDownIcon:ue}},Ct=[`id`],wt=[`id`,`tabindex`,`aria-label`,`aria-expanded`,`aria-controls`,`aria-disabled`,`onClick`,`onKeydown`,`data-p-active`,`data-p-disabled`],Tt=[`href`],Et=[`id`,`aria-labelledby`];St.render=function(i,o,u,d,p,m){var x=n(`PanelMenuList`);return y(),w(`div`,t({id:i.$id,class:i.cx(`root`)},i.ptmi(`root`)),[(y(!0),w(b,null,c(i.model,function(n,o){return y(),w(b,{key:m.getPanelKey(o)},[m.isItemVisible(n)?(y(),w(`div`,t({key:0,style:m.getItemProp(n,`style`),class:[i.cx(`panel`),m.getItemProp(n,`class`)]},{ref_for:!0},i.ptm(`panel`)),[v(`div`,t({id:m.getHeaderId(o),class:[i.cx(`header`,{item:n}),m.getItemProp(n,`headerClass`)],tabindex:m.isItemDisabled(n)?-1:i.tabindex,role:`button`,"aria-label":m.getItemLabel(n),"aria-expanded":m.isItemActive(n),"aria-controls":m.getContentId(o),"aria-disabled":m.isItemDisabled(n),onClick:function(e){return m.onHeaderClick(e,n)},onKeydown:function(e){return m.onHeaderKeyDown(e,n)}},{ref_for:!0},m.getPTOptions(`header`,n,o),{"data-p-active":m.isItemActive(n),"data-p-disabled":m.isItemDisabled(n)}),[v(`div`,t({class:i.cx(`headerContent`)},{ref_for:!0},m.getPTOptions(`headerContent`,n,o)),[i.$slots.item?(y(),g(s(i.$slots.item),{key:1,item:n,root:!0,active:m.isItemActive(n),hasSubmenu:m.isItemGroup(n),label:m.getItemLabel(n),props:m.getMenuItemProps(n,o)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):(y(),w(`a`,t({key:0,href:m.getItemProp(n,`url`),class:i.cx(`headerLink`),tabindex:-1},{ref_for:!0},m.getPTOptions(`headerLink`,n,o)),[m.getItemProp(n,`items`)?l(i.$slots,`submenuicon`,{key:0,active:m.isItemActive(n)},function(){return[(y(),g(s(m.isItemActive(n)?`ChevronDownIcon`:`ChevronRightIcon`),t({class:i.cx(`submenuIcon`)},{ref_for:!0},m.getPTOptions(`submenuIcon`,n,o)),null,16,[`class`]))]}):C(``,!0),i.$slots.headericon?(y(),g(s(i.$slots.headericon),{key:1,item:n,class:a([i.cx(`headerIcon`),m.getItemProp(n,`icon`)])},null,8,[`item`,`class`])):m.getItemProp(n,`icon`)?(y(),w(`span`,t({key:2,class:[i.cx(`headerIcon`),m.getItemProp(n,`icon`)]},{ref_for:!0},m.getPTOptions(`headerIcon`,n,o)),null,16)):C(``,!0),v(`span`,t({class:i.cx(`headerLabel`)},{ref_for:!0},m.getPTOptions(`headerLabel`,n,o)),h(m.getItemLabel(n)),17)],16,Tt))],16)],16,wt),e(_,t({name:`p-collapsible`},{ref_for:!0},i.ptm(`transition`)),{default:r(function(){return[f(v(`div`,t({id:m.getContentId(o),class:i.cx(`contentContainer`),role:`region`,"aria-labelledby":m.getHeaderId(o)},{ref_for:!0},i.ptm(`contentContainer`)),[v(`div`,t({class:i.cx(`contentWrapper`)},{ref_for:!0},i.ptm(`contentWrapper`)),[m.getItemProp(n,`items`)?(y(),w(`div`,t({key:0,class:i.cx(`content`)},{ref_for:!0},i.ptm(`content`)),[e(x,{panelId:m.getPanelId(o),items:m.getItemProp(n,`items`),templates:i.$slots,expandedKeys:i.expandedKeys,onItemToggle:m.changeExpandedKeys,onHeaderFocus:m.updateFocusedHeader,pt:i.pt,unstyled:i.unstyled},null,8,[`panelId`,`items`,`templates`,`expandedKeys`,`onItemToggle`,`onHeaderFocus`,`pt`,`unstyled`])],16)):C(``,!0)],16)],16,Et),[[S,m.isItemActive(n)]])]}),_:2},1040)],16)):C(``,!0)],64)}),128))],16,Ct)};var Dt=L.extend({name:`dock`,style:`
    .p-dock {
        position: absolute;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
    }

    .p-dock-list-container {
        display: flex;
        pointer-events: auto;
        background: dt('dock.background');
        border: 1px solid dt('dock.border.color');
        padding: dt('dock.padding');
        border-radius: dt('dock.border.radius');
    }

    .p-dock-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        outline: 0 none;
    }

    .p-dock-item {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        will-change: transform;
        padding: dt('dock.item.padding');
        border-radius: dt('dock.item.border.radius');
    }

    .p-dock-item.p-focus {
        box-shadow: dt('dock.item.focus.ring.shadow');
        outline: dt('dock.item.focus.ring.width') dt('dock.item.focus.ring.style') dt('dock.item.focus.ring.color');
        outline-offset: dt('dock.item.focus.ring.offset');
    }

    .p-dock-item-link {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        cursor: default;
        width: dt('dock.item.size');
        height: dt('dock.item.size');
    }

    .p-dock-top {
        left: 0;
        top: 0;
        width: 100%;
    }

    .p-dock-bottom {
        left: 0;
        bottom: 0;
        width: 100%;
    }

    .p-dock-right {
        right: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-right .p-dock-list {
        flex-direction: column;
    }

    .p-dock-left {
        left: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-left .p-dock-list {
        flex-direction: column;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container {
        overflow-x: auto;
        width: 100%;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container .p-dock-list {
        margin: 0 auto;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container,
    .p-dock-mobile.p-dock-right .p-dock-list-container {
        overflow-y: auto;
        height: 100%;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-right .p-dock-list-container .p-dock-list {
        margin: auto 0;
    }

    .p-dock-mobile .p-dock-list .p-dock-item {
        transform: none;
        margin: 0;
    }
`,classes:{root:function(e){var t=e.instance;return[`p-dock p-component`,`p-dock-${e.props.position}`,{"p-dock-mobile":t.queryMatches}]},listContainer:`p-dock-list-container`,list:`p-dock-list`,item:function(e){var t=e.instance,n=e.processedItem,r=e.id;return[`p-dock-item`,{"p-focus":t.isItemActive(r),"p-disabled":t.disabled(n)}]},itemContent:`p-dock-item-content`,itemLink:`p-dock-item-link`,itemIcon:`p-dock-item-icon`}}),Ot={name:`BaseDock`,extends:R,props:{position:{type:String,default:`bottom`},model:null,class:null,style:null,tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},breakpoint:{type:String,default:`960px`},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:Dt,provide:function(){return{$pcDock:this,$parentInstance:this}}};function Q(e){return Mt(e)||jt(e)||At(e)||kt()}function kt(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function At(e,t){if(e){if(typeof e==`string`)return $(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?$(e,t):void 0}}function jt(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function Mt(e){if(Array.isArray(e))return $(e)}function $(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}var Nt={name:`DockSub`,hostName:`Dock`,extends:R,emits:[`focus`,`blur`],props:{position:{type:String,default:`bottom`},model:{type:Array,default:null},templates:{type:null,default:null},tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},data:function(){return{currentIndex:-3,focused:!1,focusedOptionIndex:-1}},methods:{getItemId:function(e){return`${this.idx}_${e}`},getItemProp:function(e,t){return e&&e.item?k(e.item[t]):void 0},getPTOptions:function(e,t,n){return this.ptm(e,{context:{index:n,item:t,active:this.isItemActive(this.getItemId(n))}})},isSameMenuItem:function(e){return e.currentTarget&&(e.currentTarget.isSameNode(e.target)||e.currentTarget.isSameNode(e.target.closest(`[data-pc-section="item"]`)))},isItemActive:function(e){return e===this.focusedOptionIndex},onListMouseLeave:function(){this.currentIndex=-3},onItemMouseEnter:function(e){this.currentIndex=e},onItemClick:function(e,t){if(this.isSameMenuItem(e)){var n=this.getItemProp(t,`command`);n&&n({originalEvent:e,item:t.item})}},onListFocus:function(e){this.focused=!0,this.changeFocusedOptionIndex(0),this.$emit(`focus`,e)},onListBlur:function(e){this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onListKeyDown:function(e){switch(e.code){case`ArrowDown`:(this.position===`left`||this.position===`right`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowUp`:(this.position===`left`||this.position===`right`)&&this.onArrowUpKey(),e.preventDefault();break;case`ArrowRight`:(this.position===`top`||this.position===`bottom`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowLeft`:(this.position===`top`||this.position===`bottom`)&&this.onArrowUpKey(),e.preventDefault();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`Enter`:case`NumpadEnter`:case`Space`:this.onSpaceKey(e),e.preventDefault()}},onArrowDownKey:function(){var e=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onArrowUpKey:function(){var e=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onHomeKey:function(){this.changeFocusedOptionIndex(0)},onEndKey:function(){this.changeFocusedOptionIndex(O(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1)},onSpaceKey:function(){var e=N(this.$refs.list,`li[id="${this.focusedOptionIndex}"]`),t=e&&N(e,`[data-pc-section="itemlink"]`);t?t.click():e&&e.click()},findNextOptionIndex:function(e){var t=Q(O(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)).findIndex(function(t){return t.id===e});return t>-1?t+1:0},findPrevOptionIndex:function(e){var t=Q(O(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)).findIndex(function(t){return t.id===e});return t>-1?t-1:0},changeFocusedOptionIndex:function(e){var t=O(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`),n=e>=t.length?t.length-1:e<0?0:e;this.focusedOptionIndex=t[n].getAttribute(`id`)},disabled:function(e){return typeof e.disabled==`function`?e.disabled():e.disabled},getMenuItemProps:function(e,n){return{action:t({tabindex:-1,class:this.cx(`itemLink`)},this.getPTOptions(`itemLink`,e,n)),icon:t({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`,e,n))}}},computed:{focusedOptionId:function(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex},idx:function(){return this.menuId||this.$id}},directives:{ripple:U,tooltip:he}},Pt=[`id`,`aria-orientation`,`aria-activedescendant`,`tabindex`,`aria-label`,`aria-labelledby`],Ft=[`id`,`aria-label`,`aria-disabled`,`onClick`,`onMouseenter`,`data-p-focused`,`data-p-disabled`],It=[`href`,`target`];Nt.render=function(e,n,r,o,l,u){var d=i(`ripple`),p=i(`tooltip`);return y(),w(`div`,t({class:e.cx(`listContainer`)},e.ptm(`listContainer`)),[v(`ul`,t({ref:`list`,id:u.idx,class:e.cx(`list`),role:`menu`,"aria-orientation":r.position===`bottom`||r.position===`top`?`horizontal`:`vertical`,"aria-activedescendant":l.focused?u.focusedOptionId:void 0,tabindex:r.tabindex,"aria-label":r.ariaLabel,"aria-labelledby":r.ariaLabelledby,onFocus:n[0]||=function(){return u.onListFocus&&u.onListFocus.apply(u,arguments)},onBlur:n[1]||=function(){return u.onListBlur&&u.onListBlur.apply(u,arguments)},onKeydown:n[2]||=function(){return u.onListKeyDown&&u.onListKeyDown.apply(u,arguments)},onMouseleave:n[3]||=function(){return u.onListMouseLeave&&u.onListMouseLeave.apply(u,arguments)}},e.ptm(`list`)),[(y(!0),w(b,null,c(r.model,function(n,i){return y(),w(`li`,t({key:i,id:u.getItemId(i),class:e.cx(`item`,{processedItem:n,id:u.getItemId(i)}),role:`menuitem`,"aria-label":n.label,"aria-disabled":u.disabled(n),onClick:function(e){return u.onItemClick(e,n)},onMouseenter:function(e){return u.onItemMouseEnter(i)}},{ref_for:!0},u.getPTOptions(`item`,n,i),{"data-p-focused":u.isItemActive(u.getItemId(i)),"data-p-disabled":u.disabled(n)||!1}),[v(`div`,t({class:e.cx(`itemContent`)},{ref_for:!0},u.getPTOptions(`itemContent`,n,i)),[r.templates.item?(y(),g(s(r.templates.item),{key:1,item:n,index:i,label:n.label,props:u.getMenuItemProps(n,i)},null,8,[`item`,`index`,`label`,`props`])):f((y(),w(`a`,t({key:0,href:n.url,class:e.cx(`itemLink`),target:n.target,tabindex:`-1`},{ref_for:!0},u.getPTOptions(`itemLink`,n,i)),[!r.templates.icon&&!r.templates.itemicon?f((y(),w(`span`,t({key:0,class:[e.cx(`itemIcon`),n.icon]},{ref_for:!0},u.getPTOptions(`itemIcon`,n,i)),null,16)),[[d]]):(y(),g(s(r.templates.icon||r.templates.itemicon),{key:1,item:n,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`]))],16,It)),[[p,{value:n.label,disabled:!r.tooltipOptions},r.tooltipOptions]])],16)],16,Ft)}),128))],16,Pt)],16)};var Lt={name:`Dock`,extends:Ot,inheritAttrs:!1,matchMediaListener:null,data:function(){return{query:null,queryMatches:!1}},mounted:function(){this.bindMatchMediaListener()},beforeUnmount:function(){this.unbindMatchMediaListener()},methods:{bindMatchMediaListener:function(){var e=this;if(!this.matchMediaListener){var t=matchMedia(`(max-width: ${this.breakpoint})`);this.query=t,this.queryMatches=t.matches,this.matchMediaListener=function(){e.queryMatches=t.matches,e.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener:function(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)}},computed:{containerClass:function(){return[this.class,this.cx(`root`)]}},components:{DockSub:Nt}};Lt.render=function(r,i,a,o,s,c){var l=n(`DockSub`);return y(),w(`div`,t({class:c.containerClass,style:r.style},r.ptmi(`root`)),[e(l,{model:r.model,templates:r.$slots,tooltipOptions:r.tooltipOptions,position:r.position,menuId:r.menuId,"aria-label":r.ariaLabel,"aria-labelledby":r.ariaLabelledby,tabindex:r.tabindex,pt:r.pt,unstyled:r.unstyled},null,8,[`model`,`templates`,`tooltipOptions`,`position`,`menuId`,`aria-label`,`aria-labelledby`,`tabindex`,`pt`,`unstyled`])],16)};var Rt={class:`grid`},zt={class:`card`},Bt={class:`card`},Vt={class:`card md-6 xl-4`},Ht={class:`card md-6 xl-4`},Ut={class:`card md-6 xl-4`},Wt={class:`card md-6`},Gt={class:`files`},Kt={class:`card md-6`},qt={class:`card md-6`},Jt={class:`card md-6`},Yt={class:`dock-area`},Xt={class:`dock-icon`},Zt=ve({__name:`Menu`,setup(n){let s=_e(),l=e=>()=>s.add({severity:`info`,summary:e,life:1500}),d=[{label:`Home`,icon:`pi pi-home`,command:l(`Home`)},{label:`Projects`,icon:`pi pi-briefcase`,items:[{label:`Website redesign`,icon:`pi pi-desktop`,command:l(`Website redesign`)},{label:`Mobile app`,icon:`pi pi-mobile`,command:l(`Mobile app`)},{separator:!0},{label:`Archived`,icon:`pi pi-inbox`,items:[{label:`Q2 campaign`},{label:`Old landing page`}]}]},{label:`Reports`,icon:`pi pi-chart-bar`,command:l(`Reports`)},{label:`Inbox`,icon:`pi pi-envelope`,badge:3,command:l(`Inbox`)}],p=[{label:`Products`,icon:`pi pi-box`,items:[[{label:`Audio`,items:[{label:`Headphones`},{label:`Speakers`},{label:`Earbuds`}]}],[{label:`Workspace`,items:[{label:`Keyboards`},{label:`Monitors`},{label:`Lamps`}]}],[{label:`Travel`,items:[{label:`Backpacks`},{label:`Adapters`},{label:`Bottles`}]}]]},{label:`Resources`,icon:`pi pi-book`,items:[[{label:`Learn`,items:[{label:`Guides`},{label:`Webinars`}]}],[{label:`Company`,items:[{label:`About`},{label:`Careers`},{label:`Press`}]}]]},{label:`Pricing`,icon:`pi pi-dollar`}],m=[{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`,command:l(`New`)},{label:`Search`,icon:`pi pi-search`,command:l(`Search`)}]},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`,command:l(`Settings`)},{label:`Sign out`,icon:`pi pi-sign-out`,command:l(`Sign out`)}]}],_=[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Folder`,icon:`pi pi-folder`}]},{label:`Open`,icon:`pi pi-folder-open`},{separator:!0},{label:`Export`,icon:`pi pi-upload`}]},{label:`Edit`,icon:`pi pi-pencil`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Email`,icon:`pi pi-envelope`},{label:`Link`,icon:`pi pi-link`}]},{separator:!0},{label:`Quit`,icon:`pi pi-power-off`}],S=o(),E=o(),D=[{label:`Open`,icon:`pi pi-eye`,command:l(`Open`)},{label:`Rename`,icon:`pi pi-pencil`,command:l(`Rename`)},{label:`Duplicate`,icon:`pi pi-copy`,command:l(`Duplicate`)},{separator:!0},{label:`Delete`,icon:`pi pi-trash`,command:l(`Delete`)}],O=[`Brand guide.pdf`,`Q4 report.xlsx`,`Hero image.svg`],k=e=>E.value.show(e),A={icon:`pi pi-home`,url:`#`},ee=[{label:`Catalog`},{label:`Audio`},{label:`Headphones`},{label:`Nimbus Headphones`}],te=[{key:`mail`,label:`Mail`,icon:`pi pi-envelope`,items:[{label:`Inbox`,icon:`pi pi-inbox`},{label:`Sent`,icon:`pi pi-send`},{label:`Trash`,icon:`pi pi-trash`}]},{key:`reports`,label:`Reports`,icon:`pi pi-chart-bar`,items:[{label:`Sales`,icon:`pi pi-dollar`},{label:`Traffic`,icon:`pi pi-chart-line`}]},{key:`profile`,label:`Profile`,icon:`pi pi-user`,items:[{label:`Settings`,icon:`pi pi-cog`},{label:`Privacy`,icon:`pi pi-shield`}]}],j=[{label:`Home`,icon:`pi pi-home`},{label:`Files`,icon:`pi pi-folder`},{label:`Mail`,icon:`pi pi-envelope`},{label:`Calendar`,icon:`pi pi-calendar`},{label:`Settings`,icon:`pi pi-cog`}];return(n,o)=>{let s=i(`tooltip`);return y(),w(`div`,null,[o[22]||=v(`div`,{class:`page-header`},[v(`div`,null,[v(`h1`,null,`Menu`),v(`p`,null,`Navigation components for every level of an app.`)])],-1),v(`div`,Rt,[v(`section`,zt,[o[2]||=v(`div`,{class:`card-title`},`Menubar`,-1),e(x(J),{model:d},{start:r(()=>[...o[1]||=[v(`span`,{class:`mb-brand`},[v(`i`,{class:`pi pi-globe`}),u(` Orbit`)],-1)]]),item:r(({item:e,props:n,hasSubmenu:r,root:i})=>[v(`a`,t({class:`mb-link`},n.action),[v(`span`,{class:a(e.icon)},null,2),v(`span`,null,h(e.label),1),e.badge?(y(),g(x(oe),{key:0,value:e.badge,severity:`danger`,size:`small`},null,8,[`value`])):C(``,!0),r?(y(),w(`i`,{key:1,class:a([[`pi pi-angle-down`,{"pi-angle-right":!i}],`mb-caret`])},null,2)):C(``,!0)],16)]),end:r(()=>[e(x(ge),{placeholder:`Search`,size:`small`,class:`mb-search`})]),_:1})]),v(`section`,Bt,[o[3]||=v(`div`,{class:`card-title`},`MegaMenu`,-1),e(x(ze),{model:p})]),v(`section`,Vt,[o[4]||=v(`div`,{class:`card-title`},`Menu`,-1),e(x(T),{model:m,class:`full`})]),v(`section`,Ht,[o[5]||=v(`div`,{class:`card-title`},`TieredMenu`,-1),e(x(ce),{model:_,class:`full`})]),v(`section`,Ut,[o[6]||=v(`div`,{class:`card-title`},`PanelMenu`,-1),e(x(St),{model:te,"expanded-keys":{mail:!0},class:`full`})]),v(`section`,Wt,[o[8]||=v(`div`,{class:`card-title`},`Popup & context menu`,-1),e(x(se),{label:`Options`,icon:`pi pi-ellipsis-v`,severity:`secondary`,outlined:``,onClick:o[0]||=e=>S.value.toggle(e)}),e(x(T),{ref_key:`popupMenu`,ref:S,model:D,popup:``},null,512),o[9]||=v(`p`,{class:`muted desc`},`Right-click (or long-press) a file:`,-1),v(`ul`,Gt,[(y(),w(b,null,c(O,e=>v(`li`,{key:e,tabindex:`0`,onContextmenu:k},[o[7]||=v(`i`,{class:`pi pi-file`},null,-1),u(` `+h(e),1)],32)),64))]),e(x(Ze),{ref_key:`contextMenu`,ref:E,model:D},null,512)]),v(`section`,Kt,[o[14]||=v(`div`,{class:`card-title`},`Breadcrumb`,-1),e(x(nt),{home:A,model:ee,class:`crumbs`}),o[15]||=v(`div`,{class:`card-title second`},`Tabs`,-1),e(x(me),{value:`0`,scrollable:``},{default:r(()=>[e(x(pe),null,{default:r(()=>[e(x(K),{value:`0`},{default:r(()=>[...o[10]||=[v(`i`,{class:`pi pi-th-large`},null,-1),u(` Overview`,-1)]]),_:1}),e(x(K),{value:`1`},{default:r(()=>[...o[11]||=[v(`i`,{class:`pi pi-chart-line`},null,-1),u(` Analytics`,-1)]]),_:1}),e(x(K),{value:`2`},{default:r(()=>[...o[12]||=[v(`i`,{class:`pi pi-users`},null,-1),u(` Members`,-1)]]),_:1}),e(x(K),{value:`3`},{default:r(()=>[...o[13]||=[v(`i`,{class:`pi pi-cog`},null,-1),u(` Settings`,-1)]]),_:1})]),_:1})]),_:1})]),v(`section`,qt,[o[20]||=v(`div`,{class:`card-title`},`Steps`,-1),e(x(fe),{value:`2`,linear:``},{default:r(()=>[e(x(de),null,{default:r(()=>[e(x(G),{value:`1`},{default:r(()=>[...o[16]||=[u(`Cart`,-1)]]),_:1}),e(x(G),{value:`2`},{default:r(()=>[...o[17]||=[u(`Shipping`,-1)]]),_:1}),e(x(G),{value:`3`},{default:r(()=>[...o[18]||=[u(`Payment`,-1)]]),_:1}),e(x(G),{value:`4`},{default:r(()=>[...o[19]||=[u(`Review`,-1)]]),_:1})]),_:1})]),_:1})]),v(`section`,Jt,[o[21]||=v(`div`,{class:`card-title`},`Dock`,-1),v(`div`,Yt,[e(x(Lt),{model:j,position:`bottom`},{itemicon:r(({item:e})=>[f((y(),w(`span`,Xt,[v(`i`,{class:a(e.icon)},null,2)])),[[s,e.label,void 0,{top:!0}]])]),_:1})])])])])}}},[[`__scopeId`,`data-v-a4ebd851`]]);export{Zt as default};