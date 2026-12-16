# 26. منطق محاسبات و متدها (استخراج خام)

این فایل متدهای خام (minified) کامپوننت‌های کلیدی را نگه می‌دارد تا هیچ منطقی از دست نرود: جمع بدهکار/بستانکار، توازن سند، تسویه تنخواه، وضعیت چک، لیست حقوق، مودیان، گزارش‌ها.


---


## SanadForm

```js
{onWindowKeydown:function(e){var t=(e.ctrlKey||e.metaKey)&&"KeyS"===e.code;t&&(e.preventDefault(),!e.repeat&&this.isEditing&&this.canSubmit&&this.submit(!1))},validateRows:function(){var e=this,t=this.rows.filter(tl);if(this.invalidRowKeys=t.map((function(e){return e._key})),!t.length)return!0;var a=t.map((function(t){return e.rows.indexOf(t)+1})).join("، ");return this.notify("حساب ردیف ".concat(a," انتخاب نشده است. حساب را انتخاب کنید یا ردیف را خالی کنید."),"danger"),this.scrollToInvalidRow(),!1},scrollToInvalidRow:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.$nextTick((function(){var a=e.$el.querySelector(".sanad-row--invalid");a?a.scrollIntoView({block:"center",behavior:"smooth"}):!t&&Object.keys(e.filters).length&&(e.filters={},e.scrollToInvalidRow(!0))}))},submit:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(this.hasActiveExtension("MANUAL_SANAD")){if(!this.validateRows())return;this.hasConfirmation?this.dialog=!0:this.bedSum!=this.besSum?this.confirmDialog=!0:this.item.id?this.updateItem(e):this.storeItem(e)}else this.notify("این قابلیت در بسته فعلی شما در دسترس نیست. برای ثبت سند دستی، بسته خود را ارتقا دهید.","danger")},submitFromDialog:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.item.id?this.updateItem(e):this.storeItem(e),this.confirmDialog=!1},submitFromConfirmDialog:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.bedSum!=this.besSum?this.confirmDialog=!0:this.item.id?this.updateItem(e):this.storeItem(e),this.dialog=!1},getItemTemplate:function(){return{type:"n"}},getRowTemplate:function(){return Kr()},getItemByCode:function(e){var t=this;return this.log("Get sanad by code: ",e),this.request({url:this.endpoint("sanads/byCode"),method:"get",params:{code:e},success:function(e){t.setItem(e)}})},setItem:function(e){var t=this;this.resetUndo(),this.item=e,this.itemsToDelete=[],this.invalidRowKeys=[],this.rows=[],e.items.sort((function(e,t){return e.order-t.order})).forEach((function(e){t.rows.push(Gr(e))})),this.rows.push(this.getRowTemplate()),this.changeRouteTo(e.id),this.isEditing=!1},copySanadToNewSanad:function(){var e=this,t=this.copy(this.rows);this.clearForm(),this.$nextTick((function(){e.rows=[];var a,s=Object(o["a"])(t);try{for(s.s();!(a=s.n()).done;){var n=a.value;n.id&&delete n.id,e.rows.push(Gr(n))}}catch(i){s.e(i)}finally{s.f()}}))},clearForm:function(){this.resetUndo(),as["b"].methods.clearForm.call(this)},isTrailingRow:function(e){return e===this.rows[this.rows.length-1]},canActOn:function(e){return this.isEditing&&!!e&&!this.isTrailingRow(e)},onRowAction:function(e,t){"insertAbove"===e?this.insertRow(t,0):"insertBelow"===e?this.insertRow(t,1):"duplicate"===e?this.duplicateRowBelow(t):"delete"===e&&this.deleteRowWithUndo(t)},insertAt:function(e,t,a){if(this.canActOn(e))if(this.filtersActive)this.notify("برای درج ردیف ابتدا فیلترها را پاک کنید","warning");else{var s=Math.min(this.rows.indexOf(e)+t,this.rows.length-1);this.rows.splice(s,0,a),this.focusRowField(a,"account")}},insertRow:function(e,t){this.insertAt(e,t,Kr())},duplicateRowBelow:function(e){this.insertAt(e,1,Xr(e))},deleteRowWithUndo:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"account";if(this.canActOn(e)){var a=this.rows.indexOf(e),s=a===this.rows.length-2,n=el(e);this.deleteRow(a),n||(this.lastDeleted={row:e,index:a,next:this.rows[a]},this.$refs.undoSnackbar.show("ردیف ".concat(a+1," حذف شد"))),this.focusRowField(this.rows[s?Math.max(a-1,0):a],t)}},undoDelete:function(){var e=this.lastDeleted;e&&this.isEditing&&(this.lastDeleted=null,this.rows.splice(Qr(this.rows,e),0,e.row),e.row.id&&(this.itemsToDelete=this.itemsToDelete.filter((function(t){return t!==e.row.id}))),this.focusRowField(e.row,"account"))},resetUndo:function(){this.lastDeleted=null,this.$refs.undoSnackbar&&this.$refs.undoSnackbar.hide()},deleteAllRows:function(){this.deleteAllDialog=!1,this.resetUndo(),this.deleteRow(-1)},addRow:function(){if(this.isEditing){var e=this.rows[this.rows.length-1];e&&el(e)||(e=Kr(),this.rows.push(e)),this.focusRowField(e,"account")}},rowElement:function(e){return e&&this.$refs.rowsTable.querySelector('tr[data-row-key="'.concat(e._key,'"]'))},rowFields:function(e){return Object(ja["a"])(e.querySelectorAll($l))},fieldOf:function(e){return Al.find((function(t){return e.closest(".sanad-cell--".concat(t))}))||"account"},focusRowField:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"account",s=Object(ja["a"])(this.$refs.rowsTable.querySelectorAll(".v-select.v-input--is-focused"));this.$nextTick((function(){var n=t.rowElement(e);if(n){var i=n.querySelector(".sanad-cell--".concat(a)),o=t.rowFields(n),r=o.find((function(e){return i&&i.contains(e)}))||o[0];r&&(r.focus(),s.some((function(e){return e.contains(r)}))&&t.keepFocusThroughLateBlur(r))}}))},keepFocusThroughLateBlur:function(e){var t=function(){return e.focus()};e.addEventListener("blur",t),setTimeout((function(){return e.removeEventListener("blur",t)}),250)},isAutocompleteMenuOpen:function(e){var t=e.closest(".v-select");return!!(t&&t.__vue__&&t.__vue__.isMenuActive)},onRowsKeydown:function(e){if(this.isEditing){var t=e.target.closest&&e.target.closest("tr[data-row-key]");if(t){var a=Number(t.dataset.rowKey),s=this.rows.find((function(e){return e._key===a}));if(s){var n=e.ctrlKey||e.metaKey,i="Enter"===e.code||"NumpadEnter"===e.code,o=n&&("KeyD"===e.code||i||"Delete"===e.code);if(o){if(e.preventDefault(),e.stopPropagation(),e.repeat)return;"KeyD"===e.code?this.duplicateRowBelow(s):i?this.insertRow(s,1):this.deleteRowWithUndo(s,this.fieldOf(e.target))}else n||e.shiftKey||e.altKey||(i?this.onFieldEnter(e,t):"Tab"===e.code&&this.onFieldTab(e,t,s))}}}},onFieldEnter:function(e,t){var a=e.target;if("INPUT"===a.tagName&&!this.isAutocompleteMenuOpen(a)){e.preventDefault();var s=this.rowFields(t),n=s.indexOf(a);if(-1!==n&&n<s.length-1)s[n+1].focus();else{var i=t.nextElementSibling;while(i&&!i.hasAttribute("data-row-key"))i=i.nextElementSibling;var o=i&&this.rowFields(i)[0];o&&o.focus()}}},onFieldTab:function(e,t,a){if(this.rows.indexOf(a)===this.rows.length-2){var s=this.rowFields(t);if(e.target===s[s.length-1]){var n=this.rowElement(this.rows[this.rows.length-1]),i=n&&this.rowFields(n)[0];i&&(e.preventDefault(),i.focus())}}},getSerialized:function(){var e=this,t=nl(this.rows),a=t.items,s=t.emptiedIds;return{item:this.extractIds(this.item),items:{ids_to_delete:[].concat(Object(ja["a"])(this.itemsToDelete),Object(ja["a"])(s)),items:a.map((function(t){var a=e.extractIds(e.copy(t));return a.bed=+a.bed,a.bes=+a.bes,a}))}}}}
```


### SanadForm>SanadTabs

```js
{changeRoute:function(e){"form"==e.key?this.$router.push("/panel/sanad/form"):"list"==e.key&&"all"==e.type?this.$router.push("/report/lists/sanads"):"list"==e.key?this.$router.push("/report/lists/sanads/"+e.type):"itemList"==e.key&&this.$router.push("/report/lists/sanadItems")}}
```


### SanadForm>SanadRowMenu

```js
{show:function(e,t){var a=this,s=t&&t.target&&t.target.closest("button"),n=s?s.getBoundingClientRect():{left:0,bottom:0};this.open=!1,this.row=e,this.x=n.left,this.y=n.bottom,this.$nextTick((function(){a.open=!0}))},isBlocked:function(e){return e.insert&&!this.canInsert},choose:function(e){var t=this.row;this.open=!1,this.$emit("action",e,t)}}
```


### SanadForm>SanadUndoSnackbar

```js
{show:function(e){var t=this;this.visible=!1,this.$nextTick((function(){t.text=e,t.visible=!0}))},hide:function(){this.visible=!1},onInput:function(e){e||(this.visible=!1,this.$emit("expired"))},undo:function(){this.visible=!1,this.$emit("undo")}}
```


### SanadForm>date

```js
{getValue:function(){var e="";return e=this.value?this.toJDate(this.value):this.value,e},change:function(){var e=this;this.isDirty=!0,this.localValue!=this.getValue()&&(this.mask.resolve(String(this.localValue)),this.$nextTick((function(){var t=e.mask.value;""==t&&(t=null),e.localValue=t,e.$emit("input",e.toGDate(t))})))},setToday:function(){this.isDirty=!0,this.localValue=this.serverNow.format("jYYYY/jMM/jDD"),this.change(),this.$emit("input",this.toGDate(this.mask.value))}}
```


## Transaction

```js
(none)
```


## ChequeForm

```js
{checkSelectedAccount:function(){this.selectedAccount&&(this.itemAccount=this.selectedAccount.account,this.itemFloatAccount1=this.selectedAccount.floatAccount1,this.itemFloatAccount2=this.selectedAccount.floatAccount2,this.itemFloatAccount3=this.selectedAccount.floatAccount3,this.itemFloatAccount4=this.selectedAccount.floatAccount4)},checkChequeData:function(){var e=this;this.chequeData&&(this.chequeData.item&&Object.keys(this.chequeData.item).forEach((function(t){e.item[t]=e.chequeData.item[t]})),this.chequeData.cheque&&Object.keys(this.chequeData.cheque).forEach((function(t){e.cheque[t]=e.chequeData.cheque[t]})))},submit:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.hasConfirmation&&!confirm("از انجام این عملیات اطمینان دارید؟")||(this.isPaid||this.id?this.updateItem(e):this.storeItem(e))},getBankChequebooks:function(e){e&&this.isPaid?this.bankChequebookItems=this.chequebooks.filter((function(t){return t.account.id==e.id})):this.bankChequebookItems=[]},clearForm:function(){this.isEditing=!0,this.item=this.getItemTemplate(),this.modalMode||this.changeRouteTo(null),this.cheque.bank=null,this.cheque.chequebook=null,this.cheque.serial=null,this.itemAccount=null,this.itemFloatAccount1=null,this.itemFloatAccount2=null,this.itemFloatAccount3=null,this.itemFloatAccount4=null,this.checkSelectedAccount(),this.checkChequeData()},getData:function(){this.$refs.formList&&this.$refs.formList.$refs.datatable.getData()},validate:function(e){if(!this.hasActiveExtension("CREATE_NEW_CHEQUE"))return this.notify("شما افزونه تعریف چک را ندارید.","danger");this.modalMode?this.$emit("submit",{item:this.getSerialized(),cheque:this.cheque}):this.submit(e)},getItemTemplate:function(){var e={type:this.type,account:null,is_paid:this.isPaid,due:null,date:null};return e},getSerialized:function(){var e=this;this.item.account=this.itemAccount,this.item.floatAccount1=this.itemFloatAccount1,this.item.floatAccount2=this.itemFloatAccount2,this.item.floatAccount3=this.itemFloatAccount3,this.item.floatAccount4=this.itemFloatAccount4,this.item.serial=this.cheque.serial,this.isPaid&&!this.id&&(this.item.id=this.blankCheques.find((function(t){return t.serial==e.cheque.serial})).id);var t=this.extractIds(this.item);return this.removeAttachmentUrls(t),this.formData&&(t=this.jsonToFormData(t)),t},getItemByPosition:function(e){var t=this;return this.request({url:this.endpoint("cheques/getChequeByPosition"),method:"get",params:{is_paid:this.isPaid,type:this.type,id:this.id,position:e},success:function(e){t.setItem(e)},error:function(e){404==e.response.status&&t.notify("مورد وجود ندارد","warning")}})},setItem:function(e){this.item=e,this.id!=e.id&&this.changeRouteTo(e.id),this.isPaid&&(this.cheque.bank=e.chequebook.account,this.cheque.chequebook=e.chequebook,this.getChequebookCheques()),this.cheque.serial=e.serial,this.isEditing=!1,this.$refs.formList&&this.$refs.formList.$refs.datatable.getDataFromApi(),this.itemAccount=this.item.account,this.itemFloatAccount1=this.item.floatAccount1,this.itemFloatAccount2=this.item.floatAccount2,this.itemFloatAccount3=this.item.floatAccount3,this.itemFloatAccount4=this.item.floatAccount4},getChequebookCheques:function(){var e=this;this.chequebookCheques=[],this.cheque.chequebook&&(this.loading.getChequebookCheques=!0,this.request({url:this.endpoint("reports/lists/chequebookCheques"),method:"get",loading:!1,params:{chequebook__id:this.cheque.chequebook.id},success:function(t){e.chequebookCheques=t,e.loading.getChequebookCheques=!1}}))}}
```


## ImprestSettlementForm

```js
{rowFactorSum:function(e){var t=0;return e.value&&(t+=+e.value),e.tax&&(t+=+e.tax),t},rowSum:function(e){var t=0;return e.value&&(t+=e.value),e.tax&&(t+=e.tax),e.wage&&(t+=e.wage),t},getSettleableAmount:function(){this.settleableAmount=1e3},getItemTemplate:function(){return{items:[]}},getRowTemplate:function(){return{account:null}},clearForm:function(){this.item={},this.rows=[this.getRowTemplate()],this.id&&this.$router.push({name:"ImprestSettlementForm"})},setItem:function(e){var t=this;this.changeRouteTo(e.id),e||(e=this.getItemTemplate()),this.item=e,this.itemsToDelete=[],this.rows=[],e.items.sort((function(e,t){return e.order-t.order})).forEach((function(e){var a=Object(r["a"])({},e);t.rows.push(a)})),this.rows.push(this.getRowTemplate())},deleteRow:function(e){var t=this;if(-1==e)this.rows.forEach((function(e){e.id&&t.itemsToDelete.push(e.id)})),this.rows.splice(0,this.rows.length-1);else{var a=this.rows[e];a.id&&this.itemsToDelete.push(a.id),this.rows.splice(e,1)}},getSerialized:function(){var e=this,t={item:this.extractIds(this.item),items:{ids_to_delete:this.itemsToDelete,items:[]}};return this.rows.forEach((function(a,s){if(s!=e.rows.length-1){var n=e.copy(a);n=e.extractIds(n),e.removeAttachmentUrls(n),t.items.items.push(n)}})),this.jsonToFormData(t)}}
```


### ImprestSettlementForm>money

```js
{setAmount:function(e){if(this.absoluteValue&&e<0&&(e=-e),e||0==e){var t=Number(e);t=Number(t.toFixed(this.decimalScale)),e=isNaN(t)?String(e):t.toString()}else e="";var a=e.split(".");e=a[0].split(",").join("");var s=e.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");2==a.length&&(s="".concat(s,".").concat(a[1].substr(0,6))),this.formattedAmount=s},getAmount:function(){var e=this.formattedAmount.split(",").join("").split(".");if(2==e.length)return"".concat(e[0],".").concat(e[1].substr(0,6));var t=e[0];return""==t?null:+t},change:function(e){this.setAmount(e),this.$emit("input",this.getAmount())}}
```


### ImprestSettlementForm>date

```js
{getValue:function(){var e="";return e=this.value?this.toJDate(this.value):this.value,e},change:function(){var e=this;this.isDirty=!0,this.localValue!=this.getValue()&&(this.mask.resolve(String(this.localValue)),this.$nextTick((function(){var t=e.mask.value;""==t&&(t=null),e.localValue=t,e.$emit("input",e.toGDate(t))})))},setToday:function(){this.isDirty=!0,this.localValue=this.serverNow.format("jYYYY/jMM/jDD"),this.change(),this.$emit("input",this.toGDate(this.mask.value))}}
```


### ImprestSettlementForm>TransactionTabs

```js
{changeRoute:function(e){var t={list:"/report/lists/transactions/",form:"/panel/transaction/",defaultAccount:"/panel/defaultAccounts/",imprestSettlement:"/panel/imprestSettlement/",imprestSettlementsList:"/report/lists/imprestSettlements",imprestLedger:"/panel/imprest/ledger/",imprestBalance:"/panel/imprest/balance/"};this.$router.push(t[e.key]+e.type)}}
```


## FactorForm

```js
{to:function(e){return{name:"MoadianFactorDetail",params:{id:e.id}}},updateMoadian:function(e){var t=this;if(!this.isUpdatingMoadian&&!this.$store.state.accountingTabStale&&this.hasPerm("create","keysan_factor")){var a=this.moadianCorrectionPending;if(a||14===this.moadianWorkspaceStatus&&window.confirm("صورتحساب اصلاحی بر اساس اطلاعات فعلی این فاکتور ارسال شود؟")){this.isUpdatingMoadian=!0;var s=this.endpoint(a?"moadian/keysan/reconcileFactors/":"moadian/keysan/updateFactor/");this.request({url:s,method:"post",data:a?{factors:[Number(e)],subject:2}:{factorId:e},success:function(a){if(t.item.id===e){t.isUpdatingMoadian=!1;var s=a&&a[e];null!==s&&void 0!==s&&s.success?(t.moadianCorrectionPending=!1,t.successNotify(),t.getInvoiceSubjectStatus(e)):(t.moadianCorrectionPending=!["rejected","abandoned","not_found"].includes(null===s||void 0===s?void 0:s.state),t.notify((null===s||void 0===s?void 0:s.message)||"نتیجه اصلاح مشخص نیست. ابتدا نتیجه را بررسی کنید.","warning"))}},error:function(a){t.item.id===e&&(t.isUpdatingMoadian=!1,!a.response||a.response.status>=500?(t.moadianCorrectionPending=!0,t.notify("نتیجه اصلاح مشخص نیست. پیش از ارسال مجدد، نتیجه را بررسی کنید.","warning")):t.handleError(a,{url:s}))}})}}},getInvoiceSubjectStatus:function(e){var t=this;this.request({url:this.endpoint("moadian/keysan/invoiceSubjectStatus/"+e+"/"),method:"get",success:function(a){t.item.id===e&&(t.moadianWorkspaceStatus=Number(a.status),t.is_invoked=3===Number(a.invoice_subject)&&14===t.moadianWorkspaceStatus)}})},storeItem:function(e){var t=this,a=this.getSerialized();this.formData&&(a=this.jsonToFormData(a)),this.request({url:this.endpoint(this.createUrl),method:"post",data:a,success:function(a){t.successDialog=!0,t.successResponse(a,e)}})},resetFormAndCloseDialog:function(){this.clearForm(!0),this.successDialog=!1}}
```


### FactorForm>Accounts

```js
{getRemainType:function(){var e=this.item.balance.bed,t=this.item.balance.bes;return e==t?" - ":e>t?"بدهکار":"بستانکار"},setItem:function(e){var t=this,a="accounts/accounts/".concat(e.id),s=this.fetchedItems.find((function(t){return t.id==e.id}));s?(this.item=s,this.setPath(e.path)):this.request({url:this.endpoint(a),method:"get",success:function(a){e=a,Object(ts["a"])(e.parent)==Object(ts["a"])(72)&&(e.parent=t.parentItems.filter((function(t){return t.id==e.parent}))[0]),t.fetchedItems.push(e),t.item=e,t.isEditing=!1,t.setPath(e.path)}})},setPath:function(e){var t=[null,null,null,null,null];if(e){t[4]=e;for(var a=this.paths.find((function(t){return t.id==e})),s=3;s>=0;s--)a=this.paths.find((function(e){return e.id==a.parent})),t[s]=a.id}this.path=t},getItemTemplate:function(){return{is_real:!0,type:null,show_in_receive_transaction:!0,show_in_payment_transaction:!0,is_editable:!0,is_active:!0}},checkFormAndSubmit:function(e){"p"==this.accountType?(e.is_commercial||this.notify("تجاری یا غیر تجاری را وارد کنید","danger"),e.person_type?(e.buyer_or_seller||this.notify("حساب شخص را وارد کنید","danger"),"r"==e.person_type?e.name?e.tax_type?this.submit(!1):this.notify("نوع پرونده مالیاتی را وارد کنید","danger"):this.notify("نام کسب و کار را وارد کنید","danger"):e.name?this.submit(!1):this.notify("نام کسب و کار را وارد کنید","danger")):this.notify("نوع شخص را وارد کنید","danger")):this.submit(!1)},getData:function(){this.getAccounts(!0),this.getAccountTypes(),this.getFloatAccountGroups(!0),this.hasActiveExtension("DONT_SHOW")&&this.getPaths()},getAccount:function(e){return this.accounts.filter((function(t){return t.id=e}))[0]},getSerialized:function(){var e=this.copy(this.item);return e=this.extractIds(e),e.id||(e.account_type=this.accountType),e.path=this.path["4"],e.floatAccountGroups=[],this.floatAccountTypes.forEach((function(t){e.floatAccountGroups.push(e[t.ke])})),e},getPathTitle:function(e){return Object(u["d"])(u["b"],e)},getPathItems:function(e){var t=this;return this.paths.filter((function(a){return a.level==e&&(!a.parent||a.parent==t.path[e-1])}))},clearPath:function(e){for(var t=e+1;t<5;t++)this.path[t]=null},clearForm:function(){this.isEditing=!0,this.item=this.getItemTemplate(),this.setPath()},NumbersTo16Only:function(e){this.$refs.cart.$props.value.length>=16&&e.preventDefault(),e=e||window.event;var t=e.which?e.which:e.keyCode;if(!(t>31&&(t<48||t>57)&&46!==t))return!0;e.preventDefault()},NumbersTo24Only:function(e){this.$refs.sheba.$props.value.length>=24&&e.preventDefault(),e=e||window.event;var t=e.which?e.which:e.keyCode;if(!(t>31&&(t<48||t>57)&&46!==t))return!0;e.preventDefault()},BankNumbersTo24Only:function(e){this.$refs.bank_sheba.$props.value.length>=24&&e.preventDefault(),e=e||window.event;var t=e.which?e.which:e.keyCode;if(!(t>31&&(t<48||t>57)&&46!==t))return!0;e.preventDefault()}}
```


### FactorForm>Wares

```js
{moadianProductDescriptionLength:function(e){return Array.from((e||"").trim()).length},submitWare:function(e){this.isWare&&this.moadianProductDescriptionError?this.$refs.moadianProductDescription.focus():this.submit(e)},getConfigs:function(){var e=this;this.request({url:this.endpoint("companies/config"),method:"get",params:{module:"ware"},success:function(t){e.config=t},error:function(e){}})},setDefaults:function(){var e;this.$refs.wareForm.item.pricingType&&!this.defaultPricingType||(this.$refs.wareForm.item.pricingType=(null===(e=this.defaultPricingType)||void 0===e?void 0:e.value)||"wm",!this.item.id||this.item.base_ware?this.send_exclusive=!0:this.send_exclusive=!1);this.item.warehouse||(this.item.warehouse=this.warehouses[0].id)},getWareTitle:function(e){switch(Number(e)){case 0:return this.isService?"ماهیت خدمت":"ماهیت کالا";case 1:return this.isService?"گروه خدمت":"گروه کالا";case 2:return this.isService?"دسته بندی خدمت":"دسته بندی کالا";case 3:return this.isService?"خدمت":"کالا"}},getRowTemplate:function(){return{unit:null,conversion_factor:null,prices:{}}},getData:function(){this.getUnits(),this.getSalePriceTypes(),this.getWarehouses(),this.getWares(!0),this.getConfigs()},unitDisplay:function(e){var t,a=Object(o["a"])(this.units);try{for(a.s();!(t=a.n()).done;){var s=t.value;if(s.id==e)return s.name}}catch(n){a.e(n)}finally{a.f()}},setItem:function(e){var t=this;this.request({url:this.endpoint("wares/wares/".concat(e.id)),method:"get",success:function(a){e=a,e.salePrices.length?t.rows=e.salePrices:t.rows=[t.getRowTemplate()],e.base_ware?t.send_exclusive=!0:t.send_exclusive=!1,t.item=e}})},getSerialized:function(){var e=this,t=this.copy(this.item);return t.level=this.level,t.salePrices=this.rows.map((function(t){return e.extractIds(t)})),t.is_service=this.isService,this.send_exclusive||(t.base_ware=null),t.base_ware&&(t.exclusive_name=t.base_ware.name,t.exclusive_id=t.base_ware.code,t.value_added_tax=t.base_ware.value_added_tax),this.extractIds(t)},getItemTemplate:function(){var e={parent:null,is_active:!0,moadian_product_description:""};return this.hasActiveExtension("FIRST_IN_FIRST_OUT_PRICING")?this.defaultPricingType&&(e.pricingType=this.defaultPricingType.value):e.pricingType="wm",0!==this.warehouses.length&&(e.warehouse=this.warehouses[0].id),e},exclusiveIdKeyPress:function(e){this.$refs["exclusive-id-field"].$props.value.length>=13&&e.preventDefault(),e=e||window.event;var t=e.which?e.which:e.keyCode;if(!(t>31&&(t<48||t>57)&&46!==t))return!0;e.preventDefault()}}
```


## ListOfPayItem

```js
{to:function(e){return{name:"ListOfPayItemForm",params:{id:e.id}}},printThis:function(e){this.$refs.exportTable.exportTo(e)},getListOfPay:function(){var e=this;this.request({url:this.endpoint("payroll/paylist/simple/"+this.$route.params.id+"/"),method:"get",success:function(t){e.list_of_pay=t}})},goPay:function(){this.$router.push("/panel/pay/"+this.$route.params.id+"/")},goReport:function(){this.$router.push("/panel/reportList/"+this.$route.params.id+"/")},printInsurance:function(e){this.export_filter={id:this.$route.params.id},this.export_url="payroll/total/insurance/report",this.$refs.exportTable.exportTo(e)},printTax:function(e){this.export_filter={id:this.$route.params.id},this.export_url="payroll/tax/report",this.$refs.exportTable.exportTo(e)},printTaxWorkshop:function(e){this.export_filter={id:this.$route.params.id},this.export_url="payroll/month/tax",this.$refs.exportTable.exportTo(e)},printCardex:function(e){this.export_filter={id:this.$route.params.id},this.export_url="payroll/insuranceCardex",this.$refs.exportTable.exportTo(e)},goToList:function(){this.$router.push("/panel/ListOfPay")},UltimateList:function(){var e=this;this.request({url:this.endpoint("payroll/listOfPay/ultimate/"+this.$route.params.id+"/"),method:"post",data:{ultimate:!0,create_sanad:this.create_sanad},success:function(t){e.notify("نهایی شد","success"),e.getListOfPay(),e.accept_dialog=!1},error:function(t){e.notify(t.response.data["وضعیت"],"danger")}})},UnUltimateList:function(){var e=this;this.request({url:this.endpoint("payroll/listOfPay/ultimate/"+this.$route.params.id+"/"),method:"post",data:{ultimate:!1,create_sanad:null},success:function(t){e.notify("غیر نهایی شد","success"),e.getListOfPay(),e.un_ultimate_dialog=!1}})},DeleteList:function(){var e=this;this.request({url:this.endpoint("payroll/paylist/"+this.$route.params.id+"/"),method:"delete",success:function(t){e.notify("لیست حقوق حذف شد","success"),e.$router.push("/panel/ListOfPay")}})}}
```


### ListOfPayItem>KindPaymentCard

```js
{setStatus:function(e){this.status=e,this.$emit("changed",e)},getStatus:function(){var e=this;this.request({url:this.url,method:"get",success:function(t){return e.setStatus(t)}})},pay:function(){var e=this;this.request({url:this.url,method:"put",data:Object(r["a"])(Object(r["a"])({},Object(Ay["h"])(this.source,Vy)),{},{pay_date:this.pay_date,pay_explanation:this.pay_explanation||""}),success:function(t){e.notify("پرداخت ".concat(e.title," انجام شد"),"success"),e.source=Object(Ay["d"])(),e.pay_explanation="",e.setStatus(t)}})},deletePayment:function(){var e=this;this.request({url:this.url,method:"delete",success:function(t){e.notify("پرداخت ".concat(e.title," حذف شد"),"success"),e.setStatus(t)}})}}
```


## Closing

```js
{getData:function(){var e=this;this.getFinancialYears((function(t){e.financialYears=t}))},clearForm:function(){this.operation=null,this.targetFinancialYear=null,this.password=null,this.confirmDialog=!1},openConfirmDialog:function(e){this.operation=e,this.confirmDialog=!0},confirm:function(){"close"==this.operation?this.close():"move"==this.operation?this.move():"close-and-move"==this.operation?this.closeAndMove():"cancel-closing"==this.operation&&this.cancelClosing()},close:function(){},closeAndMove:function(){var e=this;this.request({url:this.endpoint("companies/closeFinancialYear"),method:"post",data:{target_financial_year:this.targetFinancialYear.id,password:this.password,entities:this.entities,is_advari:this.isAdvari},success:function(t){e.clearForm(),e.successNotify(),e.$store.commit("setUser",t),e.getData()}})},move:function(){var e=this;this.request({url:this.endpoint("companies/moveFinancialYear"),method:"post",data:{target_financial_year:this.targetFinancialYear.id,password:this.password,entities:this.entities},success:function(t){e.clearForm(),e.successNotify(),e.$store.commit("setUser",t)}})},error:function(e){var t=e.response.data[0]["messages"];Object(ts["a"])(t[0])==Object(ts["a"])("")?this.handleError(e,void 0):(this.errors=t,this.errorDialog=!0)},cancelClosing:function(){var e=this;this.request({url:this.endpoint("companies/cancelFinancialYearClosing"),method:"post",data:{password:this.password},success:function(t){e.clearForm(),e.successNotify(),e.$store.commit("setUser",t),e.getData()}})}}
```


### Closing>BalanceSheet

```js
{getData:function(){for(var e=this,t={},a=0,s=Object.keys(this.filters);a<s.length;a++){var n=s[a];if(["undefined",""].includes(this.filters[n]))return;if(n.includes("date")||n.includes("due")){var i=this.toGDate(this.filters[n]);if("Invalid date"==i)return void this.notify("فرمت تاریخ وارد شده معتبر نمی باشد","danger");t[n]=i}else t[n]=this.filters[n]}return this.request({url:this.endpoint("reports/newBalanceSheet"),method:"get",params:Object(r["a"])({},this.filters),success:function(t){e.d=t,Object.keys(e.d).forEach((function(t){e.d[t].remain=e.toMoney(e.d[t].remain)}))}})}}
```


### Closing>IncomeStatement

```js
{getData:function(){for(var e=this,t={},a=0,s=Object.keys(this.filters);a<s.length;a++){var n=s[a];if(["undefined",""].includes(this.filters[n]))return;if(n.includes("date")||n.includes("due")){var i=this.toGDate(this.filters[n]);if("Invalid date"==i)return void this.notify("فرمت تاریخ وارد شده معتبر نمی باشد","danger");t[n]=i}else t[n]=this.filters[n]}return this.request({url:this.endpoint("reports/newIncomeStatement"),method:"get",params:Object(r["a"])({},this.filters),success:function(t){e.rows=t.result,e.special_income=t.special_income}})}}
```


## PayList

```js
{to:function(e){return{name:"PaymentItemList",params:{id:e.id}}}}
```


## Moadian 93d6:anon_2135

```js
{getData:function(){this.getMoadianConfig()},getMoadianConfig:function(){var t=this;this.request({url:this.endpoint(this.url),method:"get",success:function(s){t.item=Object(n["a"])({username:"",password:""},s),t.item.id&&(t.isEditing=!1)}})},submit:function(){var t=this;if(this.canSave){this.isSaving=!0;var s=this.endpoint(this.url);this.request({url:s,method:"post",data:this.item,success:function(){t.isSaving=!1,t.successNotify(),t.isEditing=!1},error:function(i){t.isSaving=!1,t.handleError(i,{url:s})}})}}}
```


## Moadian 407c:MoadianFactorsList

```js
{to:function(t){return{name:"FactorForm",params:{isPreFactor:t.is_pre_factor,type:t.type,id:t.id}}}}
```


## Moadian 8d7d:FactorsList

```js
{loadStatuses:function(t){var e=this,s=t.results,a=++this.statusRequest;this.statuses={},s.length&&this.hasPerm("create","keysan_factor")?(this.statusHint="در حال بررسی…",this.request({url:this.endpoint("moadian/invoiceStatus/"),method:"post",data:{factors:s.map((function(t){return t.id}))},success:function(t){a===e.statusRequest&&(e.statusHint="نامشخص",e.statuses=t)},error:function(){a===e.statusRequest&&(e.statusHint="وضعیت در دسترس نیست")}})):this.statusHint="—"},showDetail:function(t,e){this.selectionDetail={item:t,result:e}},updateDetail:function(t){var e=this.selectionDetail.item.id;this.$set(this.statuses,e,t),this.selectionDetail.result=t},subjectLabel:function(t){var e=this.invoiceSubjects.find((function(e){return Number(e.value)===Number(t.moadian_subject)}));return Number(t.moadian_subject)&&e?e.text:"—"},canCheck:function(t){return t&&["dispatching","unknown"].includes(t.state)},canSend:function(t){return t&&(t.released||"not_found"===t.state)},sendOne:function(t){this.canAct&&(this.singleFactor=t,this.submitDialog=!0)},statusColor:function(t){return t?t.success?"success":"rejected"===t.state?"error":this.canCheck(t)?"warning":"primary":"secondary"},statusLabel:function(t){return t.success?"ثبت موفق":t.released?"آماده ارسال مجدد":"not_found"===t.state?"ارسال نشده":"rejected"===t.state?"رد شده توسط سرویس‌دهنده":"preparing"===t.state?"در حال آماده‌سازی":t.next_check?"در انتظار بررسی خودکار":this.canCheck(t)?"نیازمند بررسی پشتیبانی":"ثبت تأیید نشد"},openSubmitDialog:function(){this.singleFactor=null,this.canSubmit&&(this.submitDialog=!0)},submit:function(){var t=this;if(this.canAct&&(this.singleFactor||this.selectedFactors.length)){this.isSubmitting=!0,this.submittedFactors=this.singleFactor?[this.singleFactor]:this.selectedFactors.slice(),this.submissionError="";var e=this.submittedFactors.map((function(t){return t.id})),s=this.endpoint("moadian/keysan/submitFactors/");this.request({url:s,method:"post",data:{factors:e,include_schedule:!0,invoice_type:this.invoiceType,peyment_type:2===this.invoiceType?1:this.peymentType},success:function(s){t.showResults(e,s),t.selectedFactors=t.selectedFactors.filter((function(t){return!e.includes(t.id)})),t.$refs.datatable.getDataFromApi()},error:function(a){t.isSubmitting=!1,!a.response||a.response.status>=500?(t.submissionError="پاسخ ارسال دریافت نشد. برای جلوگیری از ارسال دوباره، ابتدا وضعیت را بررسی کنید.",t.showResults(e,{}),t.statuses=Object(n["a"])(Object(n["a"])({},t.statuses),t.response),t.selectedFactors=t.selectedFactors.filter((function(t){return!e.includes(t.id)}))):t.handleError(a,{url:s})}})}},showResults:function(t,e){this.response={},this.updateResults(t,e),this.isSubmitting=!1,this.submitDialog=!1,this.responseDialog=!0},updateResults:function(t,e){var s=Object(n["a"])({},this.response);t.forEach((function(t){var a=e&&e[t];s[t]=a&&"boolean"===typeof a.success?a:{success:!1,message:"نتیجه این فاکتور دریافت نشد. وضعیت آن را بررسی کنید."}})),this.response=s},checkSelection:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.selectedFactors;if(this.canAct&&t.length){this.submittedFactors=t.slice();var e=this.submittedFactors.map((function(t){return t.id}));this.showResults(e,{}),this.checkResults()}},checkResults:function(){var t=this;if(!this.isChecking&&!this.$store.state.accountingTabStale&&this.hasPerm("create","keysan_factor")){var e=this.unconfirmedFactors.map((function(t){return t.id}));if(e.length){this.isChecking=!0,this.submissionError="";var s=this.endpoint("moadian/keysan/reconcileFactors/");this.request({url:s,method:"post",data:{factors:e,include_schedule:!0},success:function(s){t.updateResults(e,s),t.isChecking=!1,t.statuses=Object(n["a"])(Object(n["a"])({},t.statuses),t.response)},error:function(e){t.isChecking=!1,!e.response||e.response.status>=500?t.submissionError="وضعیت دریافت نشد. پس از برقراری اتصال دوباره وضعیت را بررسی کنید.":t.handleError(e,{url:s})}})}}},to:function(t){return{name:"FactorForm",params:{isPreFactor:t.is_pre_factor,type:t.type,id:t.id}}},changeFilters:function(){this.selectedFactors=[];var t="sale"===this.factorType;this.filters=Object(n["a"])(Object(n["a"])({},this.filters),{},{type:this.factorType,is_pre_factor:!1,is_defined:!!t||null,is_moadian_back_factor:!t})}}
```
