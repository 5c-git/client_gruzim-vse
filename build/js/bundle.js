/******/ (function(modules) { // webpackBootstrap
/******/ 	// install a JSONP callback for chunk loading
/******/ 	function webpackJsonpCallback(data) {
/******/ 		var chunkIds = data[0];
/******/ 		var moreModules = data[1];
/******/ 		var executeModules = data[2];
/******/
/******/ 		// add "moreModules" to the modules object,
/******/ 		// then flag all "chunkIds" as loaded and fire callback
/******/ 		var moduleId, chunkId, i = 0, resolves = [];
/******/ 		for(;i < chunkIds.length; i++) {
/******/ 			chunkId = chunkIds[i];
/******/ 			if(Object.prototype.hasOwnProperty.call(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 				resolves.push(installedChunks[chunkId][0]);
/******/ 			}
/******/ 			installedChunks[chunkId] = 0;
/******/ 		}
/******/ 		for(moduleId in moreModules) {
/******/ 			if(Object.prototype.hasOwnProperty.call(moreModules, moduleId)) {
/******/ 				modules[moduleId] = moreModules[moduleId];
/******/ 			}
/******/ 		}
/******/ 		if(parentJsonpFunction) parentJsonpFunction(data);
/******/
/******/ 		while(resolves.length) {
/******/ 			resolves.shift()();
/******/ 		}
/******/
/******/ 		// add entry modules from loaded chunk to deferred list
/******/ 		deferredModules.push.apply(deferredModules, executeModules || []);
/******/
/******/ 		// run deferred modules when all chunks ready
/******/ 		return checkDeferredModules();
/******/ 	};
/******/ 	function checkDeferredModules() {
/******/ 		var result;
/******/ 		for(var i = 0; i < deferredModules.length; i++) {
/******/ 			var deferredModule = deferredModules[i];
/******/ 			var fulfilled = true;
/******/ 			for(var j = 1; j < deferredModule.length; j++) {
/******/ 				var depId = deferredModule[j];
/******/ 				if(installedChunks[depId] !== 0) fulfilled = false;
/******/ 			}
/******/ 			if(fulfilled) {
/******/ 				deferredModules.splice(i--, 1);
/******/ 				result = __webpack_require__(__webpack_require__.s = deferredModule[0]);
/******/ 			}
/******/ 		}
/******/
/******/ 		return result;
/******/ 	}
/******/
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// object to store loaded and loading chunks
/******/ 	// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 	// Promise = chunk loading, 0 = chunk loaded
/******/ 	var installedChunks = {
/******/ 		0: 0
/******/ 	};
/******/
/******/ 	var deferredModules = [];
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	var jsonpArray = window["webpackJsonp"] = window["webpackJsonp"] || [];
/******/ 	var oldJsonpFunction = jsonpArray.push.bind(jsonpArray);
/******/ 	jsonpArray.push = webpackJsonpCallback;
/******/ 	jsonpArray = jsonpArray.slice();
/******/ 	for(var i = 0; i < jsonpArray.length; i++) webpackJsonpCallback(jsonpArray[i]);
/******/ 	var parentJsonpFunction = oldJsonpFunction;
/******/
/******/
/******/ 	// add entry module to deferred list
/******/ 	deferredModules.push([0,1]);
/******/ 	// run deferred modules when ready
/******/ 	return checkDeferredModules();
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _utils_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(23);
/* harmony import */ var aos_src_sass_aos_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(33);
/* harmony import */ var aos_src_sass_aos_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(aos_src_sass_aos_scss__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(35);
/* harmony import */ var choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var flatpickr_dist_themes_light_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(37);
/* harmony import */ var flatpickr_dist_themes_light_css__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(flatpickr_dist_themes_light_css__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var swiper_swiper_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(39);
/* harmony import */ var swiper_swiper_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(swiper_swiper_scss__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var fslightbox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(41);
/* harmony import */ var fslightbox__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(fslightbox__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _components_window_window_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(42);
/* harmony import */ var _components_form_form_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(50);
/* harmony import */ var _components_popUp_popUp_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(53);
/* harmony import */ var _components_cookie_cookie_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(74);
/* harmony import */ var _components_validator_validator_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(43);
/* harmony import */ var _components_widget_widget_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(77);
/* harmony import */ var _components_up_up_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(80);
/* harmony import */ var _components_button_button_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(83);
/* harmony import */ var _components_video_video_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(56);
/* harmony import */ var _components_accordion_accordion_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(86);
/* harmony import */ var _components_swiper_swiper_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(89);
/* harmony import */ var _components_modal_modal_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(92);
/* harmony import */ var _components_header_header_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(95);
/* harmony import */ var _components_footer_footer_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(98);
/* harmony import */ var _components_breadcrumbs_breadcrumbs_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(101);
/* harmony import */ var _components_title_title_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(104);
/* harmony import */ var _components_alert_alert_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(59);
/* harmony import */ var _components_alert_wrapper_alert_wrapper_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(107);
/* harmony import */ var _components_map_map_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(110);
/* harmony import */ var _components_header_padding_header_padding_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(113);
/* harmony import */ var _components_social_link_social_link_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(116);
/* harmony import */ var _components_promo_main_promo_main_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(119);
/* harmony import */ var _components_post_title_post_title_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(213);
/* harmony import */ var _components_content_content_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(216);
/* harmony import */ var _components_how_how_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(219);
/* harmony import */ var _components_advantages_advantages_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(222);
/* harmony import */ var _components_statistics_statistics_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(225);
/* harmony import */ var _components_reviews_reviews_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(228);
/* harmony import */ var _components_recall_recall_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(62);
/* harmony import */ var _components_seo_seo_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(231);
/* harmony import */ var _components_article_article_js__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(234);
/* harmony import */ var _components_arrow_arrow_js__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(237);
/* harmony import */ var _components_questions_questions_js__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(240);
/* harmony import */ var _components_vacancies_vacancies_js__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(243);
/* harmony import */ var _components_error_error_js__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(246);
/* harmony import */ var _components_privacy_privacy_js__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(249);
/* harmony import */ var _components_contacts_contacts_js__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(252);
/* harmony import */ var _components_directions_directions_js__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(255);
/* harmony import */ var _components_copy_copy_js__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(258);
/* harmony import */ var _components_orders_orders_js__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(261);
/* harmony import */ var _components_discount_discount_js__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(264);
/* harmony import */ var _components_checkout_checkout_js__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(267);
/* harmony import */ var _components_flatpickr_calendar_flatpickr_calendar_js__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(270);
/* harmony import */ var _components_service_card_service_card_js__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(273);
/* harmony import */ var _components_transport_card_transport_card_js__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(276);
/* harmony import */ var _components_document_card_document_card_js__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(279);
/* harmony import */ var _components_how_card_how_card_js__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(282);
/* harmony import */ var _components_order_card_order_card_js__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(285);
// SvgSprite compiler
function requireAll(r) { r.keys().forEach(r); }
requireAll(__webpack_require__(1));
// UTILS


// LIBS SCSS




// import 'tippy.js/dist/tippy.scss';
// import 'tippy.js/animations/scale.scss';
//------------------------------------------------------------

// LIBS JS

//------------------------------------------------------------

//------------------------------------------------------------
// 100vh hack for mobile-browsers
// First we get the viewport height and we multiple it by 1% to get a value for a vh unit
let vh = window.innerHeight * 0.01;
// Then we set the value in the --vh custom property to the root of the document
document.documentElement.style.setProperty('--vh', `${vh}px`);
window.addEventListener('resize', () => {
  vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
});
// usage in css
// height: calc(var(--vh, 1vh) * 100);
// 100vh hack for mobile-browsers
//------------------------------------------------------------

// обязательный функционал для каждого проекта
// Core components








// Core components

// наработанный полезный функционал(необязательный для каждого проекта)
//Functional components




//Functional components

//компоненты необходимые практически на каждом проекте
//Basic components







//Basic components

//Project components

























//Project cards






/***/ }),
/* 1 */
/***/ (function(module, exports, __webpack_require__) {

var map = {
	"./icon-5corners.svg": 2,
	"./icon-arrow__left.svg": 6,
	"./icon-arrow__right.svg": 7,
	"./icon-attach.svg": 8,
	"./icon-close.svg": 9,
	"./icon-copy.svg": 10,
	"./icon-discount.svg": 11,
	"./icon-download.svg": 12,
	"./icon-facebook.svg": 13,
	"./icon-instagram.svg": 14,
	"./icon-mail.svg": 15,
	"./icon-max.svg": 16,
	"./icon-phone.svg": 17,
	"./icon-telegram.svg": 18,
	"./icon-trash.svg": 19,
	"./icon-viber.svg": 20,
	"./icon-vk.svg": 21,
	"./icon-whatsapp.svg": 22
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = 1;

/***/ }),
/* 2 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-5corners",
  "use": "icon-5corners-usage",
  "viewBox": "0 0 78 20",
  "content": "<symbol viewBox=\"0 0 78 20\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-5corners\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.13599 16.6158L8.10822 16.5603L0 11.4286L2.88786 9.32039L5.2759 0L8.16376 2.10818L17.7992 1.49792L16.6885 4.88211L20.2428 13.8419H16.6607L16.633 13.8696L9.21894 20L8.13599 16.6158Z\" />\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.13583 16.5338V16.5893L13.7449 13.8153L14.8001 13.8431H16.6328H16.6606L16.5495 13.0109L15.772 7.65723L16.6883 4.91104H16.6606L16.5773 4.8833L10.5239 3.82921L8.16359 2.10938V2.13711L7.44163 3.4686L5.24797 7.62949L2.99877 9.2661L2.8877 9.34932L7.24725 13.8153L8.13583 16.5338Z\" fill=\"#DBC58C\" />\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M27.4067 13.6192V12.1768C28.0176 12.5928 28.6285 12.787 29.2394 12.787C29.8781 12.787 30.3779 12.6206 30.7389 12.3154C31.1276 12.0103 31.322 11.5665 31.322 11.0394C31.322 10.5124 31.1276 10.124 30.7389 9.81892C30.3501 9.51378 29.7948 9.37509 29.0728 9.37509C28.8229 9.37509 28.3508 9.40283 27.6844 9.45831V4.63167H32.4327V5.90768H29.0173V8.21004C29.295 8.1823 29.5449 8.1823 29.7948 8.1823C30.7667 8.1823 31.5164 8.43195 32.0717 8.93126C32.5993 9.43057 32.877 10.124 32.877 10.984C32.877 11.8994 32.5716 12.6206 31.9607 13.1754C31.3498 13.7302 30.5167 14.0075 29.4338 14.0075C28.5452 14.0075 27.8788 13.8688 27.4345 13.6192H27.4067ZM45.1226 4.63167L42.2626 11.0117C41.735 12.1768 41.2074 12.9535 40.7353 13.3695C40.2355 13.7856 39.7079 14.0075 39.1248 14.0075C38.6527 14.0075 38.264 13.9521 37.9585 13.8134V12.3432C38.3195 12.5651 38.6805 12.6761 39.0415 12.6761C39.3469 12.6761 39.6246 12.5651 39.8745 12.3432C40.1244 12.1213 40.4021 11.7052 40.7076 11.1227L37.6253 4.65941H39.3747L41.2629 9.01448C41.2907 9.09769 41.374 9.31961 41.4851 9.68022C41.4851 9.62474 41.5684 9.40283 41.735 9.01448L43.5399 4.65941H45.1504L45.1226 4.63167ZM51.3149 5.9909H47.7328V13.8688H46.2056V4.65941H51.3149V5.9909ZM59.0066 13.8688V4.65941H53.9806C53.7029 6.85082 53.4252 8.59839 53.2031 9.87439C52.9532 11.1504 52.731 11.9548 52.5089 12.26C52.2868 12.5651 52.0368 12.7038 51.7869 12.7038C51.537 12.7038 51.3149 12.6483 51.0927 12.5374V13.8411C51.3704 13.9521 51.7036 13.9798 52.0646 13.9798C52.5089 13.9798 52.8977 13.8688 53.2031 13.6469C53.5085 13.425 53.7585 13.1199 53.9528 12.6761C54.1472 12.2322 54.3138 11.5665 54.5082 10.6511C54.6748 9.7357 54.9247 8.15456 55.2579 5.93542H57.5071V13.8134H59.0344L59.0066 13.8688ZM65.1155 13.9798C63.7827 13.9798 62.7275 13.5637 61.9222 12.6761C61.1169 11.8161 60.7282 10.7066 60.7282 9.31961C60.7282 7.84943 61.1447 6.65664 61.95 5.76898C62.7552 4.88133 63.866 4.4375 65.2544 4.4375C66.5594 4.4375 67.5869 4.85359 68.3921 5.71351C69.1696 6.57342 69.5861 7.68299 69.5861 9.06996C69.5861 10.5679 69.1696 11.7607 68.3644 12.6206C67.5591 13.4805 66.4761 13.9798 65.1155 13.9798ZM65.1988 5.76898C64.3658 5.76898 63.6716 6.07412 63.144 6.71212C62.6164 7.35012 62.3387 8.1823 62.3387 9.20865C62.3387 10.235 62.5886 11.0672 63.1162 11.6774C63.6161 12.3154 64.3102 12.6206 65.1433 12.6206C66.0319 12.6206 66.7261 12.3154 67.2259 11.7329C67.7257 11.1504 68.0034 10.3182 68.0034 9.23639C68.0034 8.12682 67.7535 7.29464 67.2536 6.68438C66.7538 6.07412 66.0874 5.79672 65.1988 5.79672V5.76898ZM71.28 13.8134V4.60394H74.1956C75.0842 4.60394 75.7784 4.79811 76.306 5.18646C76.8336 5.57481 77.0835 6.07412 77.0835 6.71212C77.0835 7.23916 76.9446 7.68299 76.6392 8.07134C76.3337 8.45969 75.945 8.73708 75.4174 8.90352V8.93126C76.0561 9.01448 76.5559 9.23639 76.9446 9.62474C77.3334 10.0131 77.5 10.5401 77.5 11.1781C77.5 11.9548 77.1945 12.5928 76.5837 13.0921C75.9728 13.5915 75.1675 13.8134 74.2234 13.8134H71.28ZM72.8072 5.82446V8.43195H73.8069C74.3345 8.43195 74.751 8.29326 75.0564 8.0436C75.3619 7.79395 75.5007 7.43334 75.5007 6.98951C75.5007 6.21281 74.9731 5.79672 73.9179 5.79672H72.8072V5.82446ZM72.8072 9.65248V12.5651H74.1123C74.6677 12.5651 75.112 12.4264 75.4452 12.1768C75.7506 11.9271 75.9172 11.5387 75.9172 11.0949C75.9172 10.1518 75.2508 9.65248 73.9457 9.65248H72.835H72.8072Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 3 */,
/* 4 */,
/* 5 */,
/* 6 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-arrow__left",
  "use": "icon-arrow__left-usage",
  "viewBox": "0 0 29 24",
  "content": "<symbol viewBox=\"0 0 29 24\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-arrow__left\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12.5127 1.93397L4.26209 11.0005H29V13.0005H4.26209L12.5127 22.0671L11.0335 23.4132L0.647949 12.0005L11.0335 0.587891L12.5127 1.93397Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 7 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-arrow__right",
  "use": "icon-arrow__right-usage",
  "viewBox": "0 0 29 24",
  "content": "<symbol viewBox=\"0 0 29 24\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-arrow__right\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.4873 1.93397L24.7379 11.0005H-2.09808e-05V13.0005H24.7379L16.4873 22.0671L17.9665 23.4132L28.3521 12.0005L17.9665 0.587891L16.4873 1.93397Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 8 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-attach",
  "use": "icon-attach-usage",
  "viewBox": "0 0 11 22",
  "content": "<symbol viewBox=\"0 0 11 22\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-attach\">\r\n<path d=\"M4 5.16667V16C4 16.8284 4.67157 17.5 5.5 17.5V17.5C6.32843 17.5 7 16.8284 7 16V4C7 2.34315 5.65685 1 4 1V1C2.34315 1 1 2.34315 1 4V16.5C1 18.9853 3.01472 21 5.5 21V21C7.98528 21 10 18.9853 10 16.5V3.5\" stroke-width=\"1.3\" stroke-linecap=\"round\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 9 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-close",
  "use": "icon-close-usage",
  "viewBox": "0 0 19 19",
  "content": "<symbol viewBox=\"0 0 19 19\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-close\">\r\n<path d=\"M2 2L16.9998 16.9998\" stroke-width=\"2\" stroke-linecap=\"square\" stroke-linejoin=\"round\" />\r\n<path d=\"M2 17L16.9998 2.00019\" stroke-width=\"2\" stroke-linecap=\"square\" stroke-linejoin=\"round\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 10 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-copy",
  "use": "icon-copy-usage",
  "viewBox": "0 0 20 20",
  "content": "<symbol viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-copy\">\r\n<rect x=\"2.75\" y=\"6\" width=\"11.25\" height=\"11.25\" stroke-width=\"1.5\" />\r\n<path d=\"M15.5 13.5H17V3H5.75V4.5\" stroke-width=\"1.5\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 11 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-discount",
  "use": "icon-discount-usage",
  "viewBox": "0 0 40 42",
  "content": "<symbol viewBox=\"0 0 40 42\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-discount\">\r\n<rect x=\"4\" y=\"17\" width=\"32\" height=\"24\" stroke-width=\"2\" />\r\n<rect x=\"1\" y=\"9\" width=\"38\" height=\"8\" stroke-width=\"2\" />\r\n<rect x=\"16\" y=\"9\" width=\"8\" height=\"8\" stroke-width=\"2\" />\r\n<path d=\"M25.0397 3.40839C26.1423 1.89507 27.9018 1 29.7742 1C31.819 1 33.1176 3.18946 32.1371 4.98384L31.915 5.39042C30.699 7.61581 28.3652 9 25.8293 9H23.8571H20.9658L25.0397 3.40839Z\" stroke-width=\"2\" />\r\n<path d=\"M14.9603 3.40839C13.8577 1.89507 12.0982 1 10.2258 1C8.18099 1 6.88237 3.18946 7.86286 4.98384L8.08504 5.39042C9.30105 7.61581 11.6348 9 14.1707 9H16.1429H19.0342L14.9603 3.40839Z\" stroke-width=\"2\" />\r\n<rect x=\"17\" y=\"17\" width=\"6\" height=\"24\" stroke-width=\"2\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 12 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-download",
  "use": "icon-download-usage",
  "viewBox": "0 0 20 20",
  "content": "<symbol viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-download\">\r\n<path d=\"M10.75 3V2.25H9.25V3H10.75ZM10 14L9.46967 14.5303H10.5303L10 14ZM14.5303 10.5303L15.0607 10L14 8.93934L13.4697 9.46967L14.5303 10.5303ZM6.53033 9.46967L6 8.93934L4.93934 10L5.46967 10.5303L6.53033 9.46967ZM4 15.25H3.25V16.75H4V15.25ZM16 16.75H16.75V15.25H16V16.75ZM9.25 3V14H10.75V3H9.25ZM10.5303 14.5303L14.5303 10.5303L13.4697 9.46967L9.46967 13.4697L10.5303 14.5303ZM10.5303 13.4697L6.53033 9.46967L5.46967 10.5303L9.46967 14.5303L10.5303 13.4697ZM4 16.75H16V15.25H4V16.75Z\" fill=\"#1791E9\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 13 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-facebook",
  "use": "icon-facebook-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-facebook\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0ZM19.3241 18.2687V27.7896H15.3847V18.2691H13.4167V14.9881H15.3847V13.0182C15.3847 10.3416 16.496 8.75 19.6534 8.75H22.2819V12.0313H20.6389C19.4098 12.0313 19.3285 12.4899 19.3285 13.3456L19.3241 14.9877H22.3005L21.9522 18.2687H19.3241Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 14 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-instagram",
  "use": "icon-instagram-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-instagram\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0ZM13.6524 8.22306C14.648 8.17775 14.9661 8.16667 17.5009 8.16667H17.498C20.0335 8.16667 20.3505 8.17775 21.3461 8.22306C22.3397 8.26856 23.0183 8.42586 23.6133 8.65667C24.2278 8.89487 24.7469 9.21376 25.2661 9.73293C25.7853 10.2517 26.1042 10.7724 26.3433 11.3863C26.5728 11.9798 26.7303 12.658 26.7769 13.6516C26.8217 14.6472 26.8333 14.9653 26.8333 17.5001C26.8333 20.0349 26.8217 20.3522 26.7769 21.3478C26.7303 22.341 26.5728 23.0195 26.3433 23.6131C26.1042 24.2268 25.7853 24.7475 25.2661 25.2663C24.7475 25.7855 24.2276 26.1051 23.6139 26.3435C23.02 26.5743 22.341 26.7316 21.3474 26.7771C20.3519 26.8224 20.0347 26.8335 17.4997 26.8335C14.9651 26.8335 14.6472 26.8224 13.6516 26.7771C12.6582 26.7316 11.9798 26.5743 11.3859 26.3435C10.7724 26.1051 10.2517 25.7855 9.73313 25.2663C9.21415 24.7475 8.89526 24.2268 8.65667 23.6129C8.42606 23.0195 8.26875 22.3412 8.22306 21.3476C8.17795 20.352 8.16667 20.0349 8.16667 17.5001C8.16667 14.9653 8.17833 14.647 8.22286 13.6514C8.26758 12.6582 8.42509 11.9798 8.65648 11.3861C8.89565 10.7724 9.21454 10.2517 9.73371 9.73293C10.2525 9.21396 10.7732 8.89506 11.3871 8.65667C11.9805 8.42586 12.6588 8.26856 13.6524 8.22306Z\" />\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.6635 9.84804C16.8261 9.84778 17.001 9.84786 17.1898 9.84795L17.5008 9.84804C19.9929 9.84804 20.2882 9.85698 21.2723 9.9017C22.1823 9.94332 22.6762 10.0954 23.0052 10.2231C23.4408 10.3923 23.7513 10.5945 24.0778 10.9212C24.4045 11.2479 24.6067 11.559 24.7762 11.9945C24.904 12.3231 25.0562 12.817 25.0977 13.727C25.1424 14.7109 25.1521 15.0065 25.1521 17.4974C25.1521 19.9882 25.1424 20.2838 25.0977 21.2677C25.0561 22.1777 24.904 22.6716 24.7762 23.0002C24.6071 23.4358 24.4045 23.7459 24.0778 24.0724C23.7511 24.399 23.441 24.6013 23.0052 24.7704C22.6766 24.8988 22.1823 25.0504 21.2723 25.0921C20.2884 25.1368 19.9929 25.1465 17.5008 25.1465C15.0086 25.1465 14.7132 25.1368 13.7293 25.0921C12.8193 25.0501 12.3254 24.898 11.9962 24.7702C11.5607 24.6011 11.2496 24.3989 10.9229 24.0722C10.5962 23.7455 10.394 23.4352 10.2245 22.9994C10.0967 22.6708 9.94445 22.1769 9.90303 21.2669C9.85831 20.283 9.84937 19.9874 9.84937 17.495C9.84937 15.0026 9.85831 14.7086 9.90303 13.7247C9.94464 12.8147 10.0967 12.3208 10.2245 11.9918C10.3936 11.5562 10.5962 11.2451 10.9229 10.9185C11.2496 10.5918 11.5607 10.3896 11.9962 10.22C12.3253 10.0917 12.8193 9.94001 13.7293 9.8982C14.5904 9.85931 14.924 9.84765 16.6635 9.8457V9.84804ZM22.4826 11.3978C21.8643 11.3978 21.3626 11.8989 21.3626 12.5175C21.3626 13.1358 21.8643 13.6375 22.4826 13.6375C23.101 13.6375 23.6027 13.1358 23.6027 12.5175C23.6027 11.8991 23.101 11.3974 22.4826 11.3974V11.3978ZM12.7078 17.4996C12.7078 14.8526 14.8539 12.7065 17.5009 12.7065H17.5007C20.1477 12.7065 22.2932 14.8526 22.2932 17.4996C22.2932 20.1466 20.1479 22.2918 17.5009 22.2918C14.8539 22.2918 12.7078 20.1466 12.7078 17.4996Z\" />\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5008 14.3887C19.2189 14.3887 20.6119 15.7815 20.6119 17.4998C20.6119 19.2179 19.2189 20.611 17.5008 20.611C15.7825 20.611 14.3896 19.2179 14.3896 17.4998C14.3896 15.7815 15.7825 14.3887 17.5008 14.3887V14.3887Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 15 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-mail",
  "use": "icon-mail-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-mail\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35ZM17.7439 16.5178C16.3768 16.5178 9.33345 12.5237 9.33345 12.5237V11.9C9.33345 11.1272 9.96065 10.5 10.7348 10.5H24.753C25.5279 10.5 26.1551 11.1272 26.1551 11.9L26.1439 12.6C26.1439 12.6 19.1768 16.5178 17.7439 16.5178ZM26.1439 14.7C26.1439 14.7 19.2426 18.4428 17.7439 18.4428C16.3768 18.4428 9.34395 14.7 9.34465 14.7L9.33345 23.1C9.33345 23.8728 9.96135 24.5 10.7348 24.5H24.753C25.5279 24.5 26.1551 23.8728 26.1551 23.1L26.1439 14.7Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 16 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-max",
  "use": "icon-max-usage",
  "viewBox": "0 0 1000 1000",
  "content": "<symbol viewBox=\"0 0 1000 1000\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-max\">\n<g clip-path=\"url(#icon-max_clip0_272_526)\">\n<path d=\"M750.319 0H249.681C111.786 0 0 111.786 0 249.681V750.319C0 888.214 111.786 1000 249.681 1000H750.319C888.214 1000 1000 888.214 1000 750.319V249.681C1000 111.786 888.214 0 750.319 0Z\" fill=\"url(#icon-max_paint0_linear_272_526)\" />\n<path d=\"M750.319 0H249.681C111.786 0 0 111.786 0 249.681V750.319C0 888.214 111.786 1000 249.681 1000H750.319C888.214 1000 1000 888.214 1000 750.319V249.681C1000 111.786 888.214 0 750.319 0Z\" fill=\"url(#icon-max_paint1_radial_272_526)\" />\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M508.211 878.328C433.204 878.328 398.347 867.378 337.758 823.578C299.433 872.853 178.072 911.361 172.779 845.478C172.779 796.022 161.829 754.23 149.419 708.605C134.637 652.395 117.847 589.798 117.847 499.097C117.847 282.471 295.601 119.5 506.204 119.5C716.989 119.5 882.151 290.501 882.151 501.104C882.858 708.45 715.556 877.222 508.211 878.328ZM511.314 306.743C408.75 301.451 328.815 372.443 311.113 483.767C296.513 575.929 322.428 688.165 344.51 694.005C355.095 696.56 381.74 675.025 398.347 658.418C425.808 677.389 457.787 688.783 491.057 691.45C597.33 696.562 688.137 615.656 695.272 509.5C699.426 403.118 617.602 313.014 511.314 306.926V306.743Z\" fill=\"white\" />\n</g>\n<defs>\n<linearGradient id=\"icon-max_paint0_linear_272_526\" x1=\"117.847\" y1=\"760.536\" x2=\"1000\" y2=\"500\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#44CCFF\" />\n<stop offset=\"0.662\" stop-color=\"#5533EE\" />\n<stop offset=\"1\" stop-color=\"#9933DD\" />\n</linearGradient>\n<radialGradient id=\"icon-max_paint1_radial_272_526\" cx=\"0\" cy=\"0\" r=\"1\" gradientUnits=\"userSpaceOnUse\" gradientTransform=\"translate(-23.7908 -439.185) rotate(51.356) scale(1213.52 500)\">\n<stop stop-color=\"#0000FF\" />\n<stop offset=\"1\" stop-opacity=\"0\" />\n</radialGradient>\n<clipPath id=\"icon-max_clip0_272_526\">\n<rect width=\"1000\" height=\"1000\" fill=\"white\" />\n</clipPath>\n</defs>\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 17 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-phone",
  "use": "icon-phone-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-phone\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0ZM12.8875 9.01429C12.7697 8.81964 12.5875 8.76786 12.375 8.78572C12.3339 8.79107 12.2929 8.79107 12.2411 8.75C12.1228 8.77745 12.0044 8.80412 11.886 8.83079C11.6038 8.89435 11.3216 8.95793 11.0411 9.03215C10.5446 9.16608 10.1607 9.46608 9.85353 9.87502C9.46245 10.4018 9.20352 10.9911 8.99637 11.6072C8.76601 12.2893 8.68923 12.9822 8.79994 13.7019C8.89637 14.3376 9.11066 14.9322 9.32852 15.5323C9.68746 16.5269 10.0839 17.5019 10.6393 18.4073C11.4911 19.802 12.5446 21.027 13.725 22.1502C14.6572 23.0342 15.6643 23.8253 16.7715 24.4806C17.9912 25.2003 19.3162 25.6753 20.6609 26.0896C21.3573 26.3074 22.0823 26.3664 22.8091 26.2039C23.6091 26.0253 24.3609 25.7342 25.0341 25.2628C25.277 25.0896 25.5181 24.8753 25.6877 24.6306C26.0931 24.0413 26.2092 23.3556 26.2485 22.6574C26.2627 22.4092 26.1788 22.2288 25.9699 22.1056C25.8292 22.0213 25.6889 21.9356 25.5485 21.8497C25.3021 21.6992 25.0551 21.5482 24.8038 21.4038C24.56 21.2635 24.3115 21.1311 24.0628 20.9987C23.5611 20.7313 23.0587 20.4637 22.593 20.1305C22.5432 20.0946 22.4848 20.0672 22.4269 20.04C22.4101 20.0321 22.3934 20.0243 22.377 20.0163C22.1145 19.8841 21.8644 19.9055 21.6359 20.0984C21.5234 20.1913 21.4073 20.2877 21.3109 20.3966C21.1372 20.5919 20.9659 20.7878 20.7948 20.9835C20.57 21.2406 20.3454 21.4975 20.1162 21.752C19.6823 22.2359 19.4644 22.2895 18.9055 21.9734C18.3126 21.6377 17.7251 21.2859 17.1608 20.902C15.6965 19.9109 14.5375 18.6252 13.6304 17.1126C13.4004 16.7282 13.191 16.336 12.9813 15.9432C12.9679 15.9181 12.9545 15.8931 12.9411 15.868C12.7964 15.5948 12.8518 15.3358 13.0661 15.1287C13.2344 14.9669 13.4095 14.8111 13.5847 14.6552C13.6956 14.5565 13.8067 14.4577 13.9161 14.3572C14.0041 14.2767 14.093 14.1966 14.1819 14.1165C14.434 13.8893 14.6865 13.6618 14.9215 13.4215C15.1447 13.1947 15.1518 12.909 15.0018 12.6251L14.9906 12.6058C14.9209 12.4869 14.8496 12.3651 14.775 12.2465C14.7441 12.1988 14.7111 12.152 14.6781 12.1053C14.6196 12.0225 14.5611 11.9397 14.5143 11.8518C14.3934 11.635 14.2758 11.4166 14.1582 11.1983C13.9978 10.9007 13.8376 10.6033 13.6697 10.3107C13.4377 9.90605 13.1936 9.51046 12.95 9.11557C12.9292 9.08181 12.9083 9.04805 12.8875 9.01429Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 18 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-telegram",
  "use": "icon-telegram-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-telegram\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35ZM14.2916 25.521C14.7172 25.521 14.9117 25.3316 15.1468 25.1027L15.1666 25.0835L17.2688 23.0392L21.6417 26.27C22.4464 26.714 23.0273 26.4841 23.2277 25.5228L26.0985 11.9948C26.3924 10.8165 25.6493 10.282 24.8794 10.6316L8.02252 17.1315C6.87188 17.593 6.87859 18.235 7.81279 18.521L12.1386 19.8712L22.1535 13.5529C22.6262 13.2662 23.0601 13.4204 22.704 13.7365L14.5892 21.0595L14.5893 21.0596L14.2916 25.521Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 19 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-trash",
  "use": "icon-trash-usage",
  "viewBox": "0 0 22 22",
  "content": "<symbol viewBox=\"0 0 22 22\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-trash\">\r\n<path d=\"M3.4375 6.1875L18.5625 6.1875\" stroke-width=\"1.6\" />\r\n<path d=\"M9.16699 10.083V15.583\" troke-width=\"1.6\" />\r\n<path d=\"M12.833 10.083V15.583\" stroke-width=\"1.6\" />\r\n<path d=\"M5.5 6.1875V17.3839V19.25H7.46429H14.5357H16.5V17.3839V6.1875\" stroke-width=\"1.6\" />\r\n<path d=\"M8.25 6.1875V4.125V3.4375H9.16667H12.8333H13.75V4.125V6.1875\" stroke-width=\"1.6\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 20 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-viber",
  "use": "icon-viber-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-viber\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 0C27.165 0 35 7.83502 35 17.5C35 27.165 27.165 35 17.5 35C7.83502 35 0 27.165 0 17.5C0 7.83502 7.83502 0 17.5 0ZM18.5482 7.12836C19.7381 7.27687 20.6997 7.56352 21.7548 8.07814C22.7925 8.58588 23.4566 9.06595 24.3352 9.93975C25.1585 10.7652 25.6151 11.3904 26.0994 12.3609C26.7739 13.7148 27.1579 15.3243 27.2235 17.0961C27.2478 17.7005 27.2305 17.8352 27.0921 18.0079C26.8292 18.343 26.2515 18.2876 26.0544 17.9112C25.9921 17.7869 25.9748 17.6798 25.9541 17.1963C25.9195 16.4537 25.8676 15.9736 25.7638 15.4003C25.3557 13.1518 24.2764 11.3558 22.5538 10.0675C21.1183 8.98997 19.6343 8.46496 17.6904 8.351C17.0332 8.31301 16.919 8.28886 16.7703 8.17487C16.4935 7.95727 16.4797 7.44612 16.746 7.20781C16.9086 7.05927 17.0228 7.03855 17.5866 7.05582C17.8806 7.06618 18.313 7.10072 18.5482 7.12836ZM10.6405 7.50187C10.7616 7.5433 10.9484 7.64 11.0556 7.70909C11.7128 8.14429 13.5427 10.4825 14.1411 11.6499C14.4835 12.3165 14.5977 12.8104 14.4905 13.1765C14.3797 13.5702 14.1965 13.7775 13.3766 14.4372C13.048 14.7031 12.7402 14.9759 12.6918 15.0485C12.5672 15.2281 12.4669 15.5804 12.4669 15.829C12.4704 16.4058 12.844 17.4524 13.3352 18.2571C13.7156 18.8822 14.397 19.6835 15.0716 20.2983C15.8637 21.0236 16.5624 21.5175 17.3511 21.9078C18.3646 22.412 18.9838 22.5398 19.4369 22.3292C19.5511 22.2774 19.6721 22.2083 19.7102 22.1772C19.7448 22.1461 20.0111 21.8214 20.3017 21.4623C20.862 20.7577 20.99 20.6437 21.374 20.5125C21.8618 20.3467 22.3598 20.3916 22.8614 20.6471C23.2419 20.844 24.0721 21.3586 24.6082 21.7316C25.3138 22.2255 26.822 23.4551 27.0261 23.7004C27.3858 24.1425 27.4481 24.7088 27.206 25.334C26.95 25.9937 25.9538 27.2302 25.2585 27.7586C24.629 28.2352 24.1828 28.4182 23.5947 28.4459C23.1105 28.4701 22.9098 28.4286 22.2906 28.173C17.4341 26.1733 13.5565 23.1892 10.4779 19.0895C8.86949 16.9481 7.64496 14.7273 6.80784 12.4236C6.32014 11.0801 6.29595 10.4963 6.69715 9.80903C6.87014 9.51893 7.60691 8.80051 8.14306 8.39989C9.03553 7.73673 9.44713 7.4915 9.77575 7.42244C10.0006 7.37408 10.3914 7.41207 10.6405 7.50187ZM18.7869 9.63214C20.8866 9.9395 22.5123 10.9135 23.5777 12.4954C24.1762 13.3864 24.5497 14.433 24.6777 15.5554C24.7227 15.9664 24.7227 16.7159 24.6743 16.8403C24.6293 16.9577 24.484 17.1166 24.3594 17.1822C24.2246 17.2513 23.9375 17.2444 23.7784 17.1615C23.512 17.0268 23.4324 16.8126 23.4324 16.2324C23.4324 15.3379 23.2007 14.395 22.7995 13.6627C22.3429 12.8269 21.6787 12.1362 20.8693 11.6561C20.174 11.2416 19.1467 10.9342 18.2093 10.8582C17.8703 10.8306 17.6835 10.7615 17.5555 10.613C17.3584 10.3885 17.3376 10.0846 17.5036 9.83246C17.6835 9.55269 17.9602 9.50779 18.7869 9.63214ZM19.5237 12.2398C20.2051 12.3849 20.7275 12.6439 21.1737 13.0619C21.7479 13.6041 22.0627 14.2603 22.201 15.2032C22.2944 15.818 22.2563 16.0598 22.0384 16.2601C21.8343 16.4466 21.4573 16.4535 21.229 16.2774C21.063 16.153 21.0111 16.0218 20.973 15.6661C20.9281 15.1929 20.845 14.8613 20.7033 14.5539C20.3988 13.9011 19.8627 13.5627 18.9564 13.4521C18.5309 13.4003 18.4029 13.352 18.2646 13.1897C18.0121 12.8892 18.1089 12.4022 18.4583 12.2226C18.5898 12.157 18.6451 12.15 18.9356 12.1673C19.1155 12.1777 19.3819 12.2087 19.5237 12.2398Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 21 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-vk",
  "use": "icon-vk-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-vk\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M17.5 0C7.83502 0 0 7.83502 0 17.5C0 27.165 7.83502 35 17.5 35C27.165 35 35 27.165 35 17.5C35 7.83502 27.165 0 17.5 0ZM18.9249 23.0243C18.7523 23.2062 18.4154 23.243 18.4154 23.243H17.2998C17.2998 23.243 14.8384 23.3882 12.67 21.1728C10.3054 18.7558 8.21737 13.9603 8.21737 13.9603C8.21737 13.9603 8.09686 13.6457 8.22742 13.4943C8.37441 13.3231 8.77521 13.3123 8.77521 13.3123L11.442 13.2953C11.442 13.2953 11.6931 13.3356 11.873 13.4656C12.0218 13.5731 12.1049 13.773 12.1049 13.773C12.1049 13.773 12.5358 14.843 13.1064 15.8109C14.2212 17.701 14.7398 18.1141 15.1177 17.9116C15.6692 17.6167 15.5039 15.24 15.5039 15.24C15.5039 15.24 15.514 14.3779 15.2264 13.9934C15.0036 13.6959 14.5836 13.609 14.3983 13.5848C14.2477 13.5651 14.4942 13.2227 14.8137 13.0695C15.2939 12.8392 16.1412 12.8257 17.1427 12.8356C17.9233 12.8436 18.1479 12.8911 18.4529 12.9637C19.1606 13.1314 19.1385 13.6686 19.0908 14.8281C19.0766 15.1749 19.06 15.5773 19.06 16.0421C19.06 16.1466 19.0569 16.2579 19.0537 16.3725C19.0372 16.9665 19.0182 17.6467 19.417 17.8999C19.6215 18.029 20.1209 17.9187 21.3708 15.836C21.9633 14.8484 22.407 13.6878 22.407 13.6878C22.407 13.6878 22.5047 13.4808 22.6554 13.3921C22.8097 13.3016 23.0178 13.3294 23.0178 13.3294L25.8243 13.3123C25.8243 13.3123 26.6679 13.2129 26.804 13.5875C26.9473 13.9791 26.489 14.895 25.3423 16.3952C24.2545 17.8187 23.7252 18.3428 23.7738 18.8063C23.8093 19.145 24.1534 19.4513 24.8137 20.0526C26.1921 21.3088 26.5616 21.9697 26.6503 22.1285C26.6577 22.1417 26.6631 22.1514 26.667 22.1577C27.2851 23.1641 25.9814 23.243 25.9814 23.243L23.488 23.277C23.488 23.277 22.953 23.381 22.2482 22.906C21.8789 22.6574 21.5182 22.2514 21.1745 21.8647C20.6497 21.274 20.1649 20.7284 19.7511 20.8573C19.0564 21.0742 19.0774 22.5431 19.0774 22.5431C19.0774 22.5431 19.0828 22.8576 18.9249 23.0243Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 22 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);
/* harmony import */ var _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1__);


var symbol = new _node_modules_svg_baker_runtime_browser_symbol_js__WEBPACK_IMPORTED_MODULE_0___default.a({
  "id": "icon-whatsapp",
  "use": "icon-whatsapp-usage",
  "viewBox": "0 0 35 35",
  "content": "<symbol viewBox=\"0 0 35 35\" xmlns=\"http://www.w3.org/2000/svg\" id=\"icon-whatsapp\">\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M35 17.5C35 27.165 27.165 35 17.5 35C7.83502 35 0 27.165 0 17.5C0 7.83502 7.83502 0 17.5 0C27.165 0 35 7.83502 35 17.5ZM18.0726 27.2364H18.0769C23.8143 27.2341 28.4806 22.5667 28.4829 16.8305C28.484 14.0501 27.4026 11.4356 25.438 9.46876C23.4733 7.5018 20.8606 6.4181 18.0768 6.41689C12.3411 6.41689 7.67298 11.0848 7.67069 16.8223C7.66991 18.6563 8.14909 20.4464 9.05973 22.0246L7.58345 27.4169L13.0998 25.9698C14.6198 26.7989 16.331 27.2358 18.0726 27.2364Z\" />\r\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.6711 24.2727L13.3553 24.0853L10.0818 24.944L10.9555 21.7524L10.7499 21.4251C9.88409 20.0481 9.42682 18.4565 9.42749 16.8222C9.42938 12.0535 13.3094 8.17383 18.0802 8.17383C20.3904 8.17463 22.562 9.07541 24.1949 10.7103C25.8279 12.3451 26.7267 14.5181 26.7258 16.8292C26.7239 21.5983 22.8439 25.4783 18.0768 25.4783H18.0733C16.5213 25.4777 14.9991 25.0608 13.6711 24.2727ZM22.963 19.0699C23.1443 19.1575 23.2668 19.2167 23.3191 19.304C23.3841 19.4124 23.3841 19.933 23.1675 20.5405C22.9508 21.1478 21.912 21.7021 21.4124 21.7768C20.9645 21.8437 20.3976 21.8717 19.7747 21.6737C19.3971 21.5539 18.9128 21.3939 18.2925 21.126C15.8549 20.0735 14.2076 17.711 13.8963 17.2645C13.8745 17.2332 13.8592 17.2113 13.8507 17.1999L13.8486 17.1971C13.711 17.0136 12.789 15.7834 12.789 14.5102C12.789 13.3125 13.3773 12.6848 13.6481 12.3958C13.6667 12.376 13.6838 12.3578 13.699 12.3411C13.9374 12.0808 14.2191 12.0157 14.3924 12.0157C14.5657 12.0157 14.7392 12.0173 14.8907 12.0249C14.9094 12.0259 14.9289 12.0258 14.949 12.0256C15.1005 12.0248 15.2894 12.0236 15.4757 12.4713C15.5474 12.6435 15.6523 12.8989 15.763 13.1683C15.9867 13.713 16.2339 14.3148 16.2774 14.4019C16.3424 14.532 16.3858 14.6838 16.2991 14.8574C16.2861 14.8835 16.274 14.908 16.2625 14.9315C16.1975 15.0644 16.1496 15.1622 16.0391 15.2912C15.9956 15.3419 15.9507 15.3966 15.9058 15.4512C15.8164 15.5602 15.7269 15.6691 15.6491 15.7467C15.5189 15.8764 15.3834 16.017 15.5351 16.2773C15.6867 16.5376 16.2086 17.3891 16.9815 18.0785C17.8124 18.8197 18.5346 19.1329 18.9006 19.2917C18.9721 19.3227 19.03 19.3478 19.0725 19.3691C19.3324 19.4993 19.4841 19.4775 19.6358 19.304C19.7875 19.1305 20.2858 18.5448 20.4591 18.2845C20.6324 18.0243 20.8058 18.0676 21.0441 18.1544C21.2825 18.2412 22.5608 18.8702 22.8208 19.0003C22.8716 19.0257 22.919 19.0486 22.963 19.0699Z\" />\r\n</symbol>"
});
var result = _node_modules_svg_sprite_loader_runtime_browser_sprite_build_js__WEBPACK_IMPORTED_MODULE_1___default.a.add(symbol);
/* harmony default export */ __webpack_exports__["default"] = (symbol);

/***/ }),
/* 23 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _utils_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(24);
/* harmony import */ var _utils_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_utils_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _main_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(27);
/* harmony import */ var _main_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_main_scss__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _geometry_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(29);
/* harmony import */ var _geometry_scss__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_geometry_scss__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _fonts_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(31);
/* harmony import */ var _fonts_scss__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_fonts_scss__WEBPACK_IMPORTED_MODULE_3__);
/* eslint-disable */




/* eslint-enable */


/***/ }),
/* 24 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(26);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 25 */,
/* 26 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 27 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(28);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 28 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 29 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(30);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 30 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 31 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(32);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 32 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 33 */,
/* 34 */,
/* 35 */,
/* 36 */,
/* 37 */,
/* 38 */,
/* 39 */,
/* 40 */,
/* 41 */,
/* 42 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _validator_validator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(43);
/* harmony import */ var _form_form__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(50);
/* harmony import */ var _popUp_popUp__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(53);
/* harmony import */ var _video_video__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(56);
/* harmony import */ var _alert_alert__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(59);
/* harmony import */ var _recall_recall__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(62);







window.Corners5ProjectLayout = {
  getFormMessage: _form_form__WEBPACK_IMPORTED_MODULE_1__["getFormMessage"],
  setTextareaAutoHeight: _form_form__WEBPACK_IMPORTED_MODULE_1__["setTextareaAutoHeight"],
  summonPopUp: _popUp_popUp__WEBPACK_IMPORTED_MODULE_2__["summonPopUp"],
  removePopUp: _popUp_popUp__WEBPACK_IMPORTED_MODULE_2__["removePopUp"],
  findVideos: _video_video__WEBPACK_IMPORTED_MODULE_3__["default"],
  summonAlert: _alert_alert__WEBPACK_IMPORTED_MODULE_4__["summonAlert"],
  removeAlert: _alert_alert__WEBPACK_IMPORTED_MODULE_4__["removeAlert"],
  getFocusOnInput: _recall_recall__WEBPACK_IMPORTED_MODULE_5__["default"],
  validation: {
    validateForm: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["validateForm"],
    maskNumber: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["maskNumber"],
    maskPhone: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["maskPhone"],
    maskInternationalPhone: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["maskInternationalPhone"],
    initPasswordEye: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["initPasswordEye"],
    initAgreeCheckbox: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["initAgreeCheckbox"],
    initFileLoadInput: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["initFileLoadInput"],
    focusFirstInput: _validator_validator__WEBPACK_IMPORTED_MODULE_0__["focusFirstInput"],
  },
};


/***/ }),
/* 43 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "validateForm", function() { return validateForm; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "maskNumber", function() { return maskNumber; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "maskPhone", function() { return maskPhone; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "maskInternationalPhone", function() { return maskInternationalPhone; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initPasswordEye", function() { return initPasswordEye; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initAgreeCheckbox", function() { return initAgreeCheckbox; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initFileLoadInput", function() { return initFileLoadInput; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "focusFirstInput", function() { return focusFirstInput; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initNeedLoadFile", function() { return initNeedLoadFile; });
/* harmony import */ var _validator_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(44);
/* harmony import */ var _validator_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_validator_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var inputmask__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(46);
/* harmony import */ var inputmask__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(inputmask__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var formbouncerjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(48);
/* harmony import */ var formbouncerjs__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(formbouncerjs__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(35);
/* harmony import */ var choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(choices_js_src_styles_choices_scss__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var choices_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(49);
/* harmony import */ var choices_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(choices_js__WEBPACK_IMPORTED_MODULE_4__);








const validateForm = (form) => {
  const forma = document.querySelector(`${form}`);

  let validator = new formbouncerjs__WEBPACK_IMPORTED_MODULE_2___default.a(form, {
    fieldClass: 'validator__input--error',
    errorClass: 'validator__error',
    disableSubmit: true,
    emitEvents: true,
    // messageAfterField: false,
    customValidations: {
      text(field) {
        const selector = field.classList.contains('validator__text');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        const cuttedSpacesValue = field.value.replace(/\s\s+/g, ' ');
        const trimmedValue = cuttedSpacesValue.trim();
        field.value = trimmedValue;

        // Разрешены только буквы и тире
        const textRegexp = new RegExp(/^([a-zA-ZА-Яа-яЁё-]+\s?)*$/);

        if (field.value.match(textRegexp)
        && field.value.length >= 2
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      textarea(field) {
        const selector = field.classList.contains('validator__textarea');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        const cuttedSpacesValue = field.value.replace(/\s\s+/g, ' ');
        const trimmedValue = cuttedSpacesValue.trim();
        field.value = trimmedValue;

        // Разрешены буквы, цифры, спец.символы
        const textRegexp = new RegExp(/^([a-zA-ZА-Яа-яЁё0-9-!$%^&amp;*()_+|~=`{}[\]:;;&lt;&gt;?",.@#№'&quot;«;»;/|/\\/]+\s?)*$/);

        if (field.value.match(textRegexp)
        && field.value.length >= 4
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      number(field) {
        const selector = field.classList.contains('validator__number');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        if (field.value.length >= 1
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      email(field) {
        const selector = field.classList.contains('validator__mail');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        // const cuttedSpacesValue = field.value.replace(/\s+/g, '');
        const trimmedValue = field.value.trim();
        field.value = '';
        field.value = trimmedValue;

        const regexp = new RegExp(/^([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x22([^\x0d\x22\x5c\x80-\xff]|\x5c[\x00-\x7f])*\x22)(\x2e([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x22([^\x0d\x22\x5c\x80-\xff]|\x5c[\x00-\x7f])*\x22))*\x40([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x5b([^\x0d\x5b-\x5d\x80-\xff]|\x5c[\x00-\x7f])*\x5d)(\x2e([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x5b([^\x0d\x5b-\x5d\x80-\xff]|\x5c[\x00-\x7f])*\x5d))*(\.\w{2,})+$/);
        if (field.value.match(regexp)) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      file(field) {
        const selector = field.classList.contains('validator__file-input');

        if (!selector) return false;
        // const description = field.parentElement.querySelector('.validator__description');
        const files = Object.values(field.files);

        let totalSize = 0;
        files.forEach((file) => {
          totalSize += file.size;
        });

        if (totalSize < 12582912) {
          field.classList.add('validator__input--valid');
          // description.classList.remove('validator__description--error');
          // description.classList.add('validator__description--valid');

          return false;
        }

        field.classList.remove('validator__input--valid');
        // description.classList.add('validator__description--error');
        // description.classList.remove('validator__description--valid');

        return true;
      },
      ruPhone(field) {
        const selector = field.classList.contains('validator__phone');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        if (field.value.length === 10) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      intPhone(field) {
        const selector = field.classList.contains('validator__country-phone');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        if (field.value.length === field.getAttribute('data-mask').length) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      password(field) {
        const selector = field.classList.contains('validator__password');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        field.value.replace(/\s/g, '');
        if (field.value.length >= 6 && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      passwordMatch(field) {
        const selector = field.getAttribute('data-bouncer-match');

        if (!selector) return false;

        field.value = field.value.replace(/\s/g, '');
        const otherField = field.form.querySelector(selector);
        if (!otherField) return false;
        return otherField.value !== field.value;
      },
    },
    messages: {
      missingValue: {
        default: 'Заполните поле',
      },
      patternMismatch: {
        default: 'Значение поля не удовлетворяет требованиям!',
        email: 'Заполните поле',
      },
      wrongLength: {
        over: 'wrongLength over',
        under: 'wrongLength under',
      },
      outOfRange: {
        over: 'outOfRange over',
        under: 'outOfRange under',
      },
      file: 'Необходим файл!',
      text: 'Неправильно!',
      textarea: 'Неправильно!',
      number: 'Допускаются только цифры!',
      ruPhone: 'Заполните поле',
      intPhone: 'Выбери и введи междонародный телефон!',
      password: 'Введи пароль!',
      passwordMatch: 'Значения полей не совпадают!',
    },
  });

  forma.addEventListener('reset', () => {
    validator.destroy();
    validator = validateForm(form);

    forma.querySelectorAll('.validator__description').forEach((description) => {
      description.classList.remove('validator__description--error');
      description.classList.remove('validator__description--valid');
    });

    forma.querySelectorAll('.validator__input--valid').forEach((input) => {
      input.classList.remove('validator__input--valid');
    });

    forma.querySelectorAll('.validator__input--error').forEach((input) => {
      input.classList.remove('validator__input--error');
    });
  }, { once: true });

  return validator;
};

const maskNumber = (form, input, maxNumber) => {
  const numberMask = new inputmask__WEBPACK_IMPORTED_MODULE_1___default.a(`9{0,${maxNumber}}`, {
    autoUnmask: true,
  });

  const inputsContainer = document.querySelector(`${form}`);
  const inputs = inputsContainer.querySelectorAll(`${input}`);

  inputs.forEach((field) => {
    numberMask.mask(field);
  });
};

const maskPhone = (form, input) => {
  const phoneMask = new inputmask__WEBPACK_IMPORTED_MODULE_1___default.a('+7 [(999) 999-99-99]', {
    autoUnmask: true,
    showMaskOnHover: false,
  });

  const phonesContainer = document.querySelector(`${form}`);
  const inputs = phonesContainer.querySelectorAll(`${input}`);

  inputs.forEach((phone) => {
    phoneMask.mask(phone);

    phone.addEventListener('paste', (evt) => {
      evt.preventDefault();
      const initialValue = (evt.clipboardData || window.clipboardData).getData('text');
      let serializedValue = initialValue.replace(/[^-0-9]/gim, '');

      if (Number(serializedValue.charAt(0)) === 7) {
        serializedValue = serializedValue.slice(1);
      } if (Number(serializedValue.charAt(0)) === 8) {
        serializedValue = serializedValue.slice(1);
      }
      phone.value = Number(serializedValue);
    });
  });
};

const maskInternationalPhone = (form) => {
  const hashContainer = document.querySelector(`${form}`);
  const countryPhone = hashContainer.querySelector('.validator__country-phone');
  const firstPhoneMask = hashContainer.querySelector('.validator__country-mask').getAttribute('data-mask');

  countryPhone.setAttribute('data-mask', firstPhoneMask.replace(/[^9]/g, ''));

  let phoneMask = new inputmask__WEBPACK_IMPORTED_MODULE_1___default.a(firstPhoneMask, {
    autoUnmask: true,
  });

  phoneMask.mask(countryPhone);

  const options = [];

  const optionsData = hashContainer.querySelectorAll('.validator__country-mask');

  optionsData.forEach((option, index) => {
    options.push({
      value: option.getAttribute('data-value'),
      label: option.getAttribute('data-country'),
      id: index + 1,
      customProperties: {
        mask: option.getAttribute('data-mask'),
        flag: option.getAttribute('data-flag'),
      },
    });
  });

  const choicesSelect = hashContainer.querySelector('.validator__country-select');

  const choicesNolint = new choices_js__WEBPACK_IMPORTED_MODULE_4___default.a(choicesSelect, {
    searchEnabled: false,
    itemSelectText: '',
    shouldSort: false,
    choices: options,
    classNames: {
      containerOuter: 'choices validator__countries',
    },
    callbackOnCreateTemplates(template) {
      return {
        item(classNames, data) {
          return template(`
            <div class="${classNames.item} ${data.highlighted ? classNames.highlightedState : classNames.itemSelectable} 
            ${data.placeholder ? classNames.placeholder : ''}" 
            data-item data-id="${data.id}" data-value="${data.value}" ${data.active ? 'aria-selected="true"' : ''} 
            ${data.disabled ? 'aria-disabled="true"' : ''}> 
            <p class='choices__flag' style='background-image: url(${options[(data.choiceId - 1)].customProperties.flag})'></p>
            ${data.label}
            </div>
          `);
        },
        choice(classNames, data) {
          return template(`
            <div class="${classNames.item} ${classNames.itemChoice} 
            ${data.disabled ? classNames.itemDisabled : classNames.itemSelectable}"
            data-select-text="${this.config.itemSelectText}" data-choice 
            ${data.disabled ? 'data-choice-disabled aria-disabled="true"' : 'data-choice-selectable'} 
            data-id="${data.id}" data-value="${data.value}" 
            ${data.groupId > 0 ? 'role="treeitem"' : 'role="option"'}>
            <p class='choices__flag' style='background-image: url(${options[(data.id - 1)].customProperties.flag})'></p>
            ${data.label}
            </div>
          `);
        },
      };
    },
  });

  choicesSelect.addEventListener('choice', (evt) => {
    countryPhone.setAttribute('data-mask', evt.detail.choice.customProperties.mask.replace(/[^9]/g, ''));
    countryPhone.inputmask.remove();
    countryPhone.value = '';
    countryPhone.focus();
    countryPhone.blur();
    phoneMask = new inputmask__WEBPACK_IMPORTED_MODULE_1___default.a(evt.detail.choice.customProperties.mask, {
      autoUnmask: true,
    });
    phoneMask.mask(countryPhone);
  });
};

const initPasswordEye = (form) => {
  const eyeContainer = document.querySelector(`${form}`);
  const eyes = eyeContainer.querySelectorAll('.validator__eye');
  const passwords = eyeContainer.querySelectorAll('.validator__password');

  eyes.forEach((eye, index) => {
    eye.addEventListener('click', () => {
      eye.classList.toggle('validator__eye--open');
      if (passwords[index].type === 'password') {
        passwords[index].type = 'text';
      } else {
        passwords[index].type = 'password';
      }
    });
  });
};

const initAgreeCheckbox = (form) => {
  const checkboxContainer = document.querySelector(`${form}`);
  const checkboxLabel = checkboxContainer.querySelector('.validator__legal');
  const checkbox = checkboxContainer.querySelector('.validator__agree');
  const submitButton = checkboxContainer.querySelector('button[type="submit"]');

  checkboxLabel.addEventListener('click', () => {
    const isExeeded = checkboxContainer.querySelector('.validator__size-warning--exeeded');

    if (isExeeded) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      if (checkbox.checked === true) {
        checkbox.checked = false;
      } else {
        checkbox.checked = true;
      }
    }
    checkbox.onchange = () => {
      if (checkbox.checked) {
        submitButton.classList.remove('validator__submit--disabled');
        submitButton.disabled = false;
        checkbox.setAttribute('checked', true);
      } else {
        submitButton.classList.add('validator__submit--disabled');
        submitButton.disabled = true;
        checkbox.setAttribute('checked', false);
      }
    };
  });
};

const initFileLoadInput = (form, template) => {
  const filesForm = document.querySelector(`${form}`);
  const filesContainer = filesForm.querySelector('.validator__file-container');
  const loadInput = filesContainer.querySelector('.validator__file-input');
  const sizeWarning = filesContainer.querySelector('.validator__size-warning');
  const loadedFilesContainer = filesForm.querySelector('.validator__loaded-files');
  const cleaner = filesForm.querySelector('.validator__cleaner');
  const submitButton = filesForm.querySelector('button[type="submit"]');
  cleaner.style.display = 'none';

  filesForm.addEventListener('reset', () => {
    filesContainer.innerHTML = '';
    filesContainer.innerHTML = template;
    loadedFilesContainer.innerHTML = '';
    initFileLoadInput(`${form}`, template);
    document.querySelectorAll('.recall__label--focused').forEach((label) => {
      label.classList.remove('recall__label--focused');
    });
  }, { once: true });

  cleaner.addEventListener('click', () => {
    filesContainer.innerHTML = '';
    filesContainer.innerHTML = template;
    loadedFilesContainer.innerHTML = '';
    initFileLoadInput(`${form}`, template);
    submitButton.classList.remove('validator__submit--disabled');
    submitButton.disabled = false;
  });

  loadInput.addEventListener('change', () => {
    const files = Object.values(loadInput.files);

    loadedFilesContainer.innerHTML = '';

    let totalSize = 0;

    files.forEach((file) => {
      totalSize += file.size;
    });

    if (totalSize > 0) {
      cleaner.style.display = 'grid';
    } else {
      cleaner.style.display = 'none';
    }

    if (totalSize < 10485760 && files.length <= 3) {
      sizeWarning.classList.remove('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Не более 3-х файлов в формате jpeg, gif, png, pdf, doc, docx. Размер не более 10 MB.';

      files.forEach((file) => {
        let str = file.size;
        str = str.toString();
        str = Math.ceil(str / 1024);
        const fileTemplate = `
          <div class="validator__file">
            <p class="validator__file-name">${file.name}</p>
            <p class='validator__size'>${str}&nbsp;КБ</p>
          </div>
          `;

        loadedFilesContainer.insertAdjacentHTML('beforeend', fileTemplate);
      });

      submitButton.classList.remove('validator__submit--disabled');
      submitButton.disabled = false;
    } else if (totalSize > 10241440) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      sizeWarning.classList.add('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Размер файла не должен превышать 10 МБ!';
    } else if (files.length > 3) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      sizeWarning.classList.add('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Превышен лимит кол-ва файлов!';
    }
  });
};

const initNeedLoadFile = (form, template) => {
  initFileLoadInput(form, template);
};

const focusFirstInput = (form) => {
  const formContainer = document.querySelector(`${form}`);
  const input = formContainer.querySelector('input');
  input.focus();
};




/***/ }),
/* 44 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(45);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 45 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 46 */,
/* 47 */,
/* 48 */,
/* 49 */,
/* 50 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFormMessage", function() { return getFormMessage; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setTextareaAutoHeight", function() { return setTextareaAutoHeight; });
/* harmony import */ var _form_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(51);
/* harmony import */ var _form_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_form_scss__WEBPACK_IMPORTED_MODULE_0__);


// автоматическая высота для textarea
function OnInput() {
  this.style.height = 'auto';
  this.style.height = `${this.scrollHeight}px`;
}

const setTextareaAutoHeight = () => {
  const textareas = document.querySelectorAll('textarea.validator__textarea');
  textareas.forEach((element) => {
    element.setAttribute('style', `height:${element.scrollHeight}px;overflow-y:hidden;`);
    element.addEventListener('input', OnInput);
  });
};

const getBackForm = (evt) => {
  if (evt.target.classList.contains('form__reset')) {
    const content = evt.currentTarget.querySelector('.form__content');
    const message = evt.currentTarget.querySelector('.form__fail');
    const form = evt.currentTarget.querySelector('form');
    const submitButton = evt.currentTarget.querySelector('button[type="submit"]');

    form.reset();
    submitButton.removeAttribute('disabled');
    content.classList.remove('form__content--hidden');
    message.classList.remove('form__visible');
    evt.currentTarget.removeEventListener('click', getBackForm);
  }
};

const getFormMessage = (form, bollean) => {
  const template = document.querySelector(form);
  const content = template.querySelector('.form__content');

  content.classList.add('form__content--hidden');
  if (bollean === true) {
    const message = template.querySelector('.form__greetings');
    message.classList.add('form__visible');
  } else {
    const message = template.querySelector('.form__fail');
    message.classList.add('form__visible');
    template.addEventListener('click', getBackForm);
  }
};

// setTextareaAutoHeight();




/***/ }),
/* 51 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(52);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 52 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 53 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "summonPopUp", function() { return summonPopUp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "removePopUp", function() { return removePopUp; });
/* harmony import */ var _popUp_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(54);
/* harmony import */ var _popUp_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_popUp_scss__WEBPACK_IMPORTED_MODULE_0__);


const body = document.querySelector('body');
const activePopUps = [];

const summonPopUp = (template, fixer) => {
  const popUpName = template.slice(1);
  const templateContent = document.querySelector(`#${popUpName}`).content.cloneNode(true);
  const popup = templateContent.querySelector(`.${popUpName}`);
  const close = popup.querySelector('.popUp__close');

  activePopUps.push(popup);

  if (fixer === true) {
    body.classList.add('popUp__body-fixer');

    popup.querySelector('.popUp__overlay').addEventListener('click', () => {
      popup.remove();
      activePopUps.pop();
      body.classList.remove('popUp__body-fixer');
    });
  }

  if (close) {
    close.addEventListener('click', () => {
      popup.remove();
      activePopUps.pop();
      if (fixer === true) {
        body.classList.remove('popUp__body-fixer');
      }
    });
  }

  body.append(templateContent);
};

const removePopUp = (template, fixer) => {
  const templateContent = document.querySelector(`${template}`);

  if (fixer === true) {
    body.classList.remove('popUp__body-fixer');
  }

  templateContent.remove();
};

document.addEventListener('keydown', (evt) => {
  if (evt.code === 'Escape') {
    const lastActivePopUp = activePopUps.pop();
    if (lastActivePopUp !== undefined) {
      lastActivePopUp.remove();
      body.classList.remove('popUp__body-fixer');
    }
  }
});




/***/ }),
/* 54 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(55);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 55 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 56 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _video_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(57);
/* harmony import */ var _video_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_video_scss__WEBPACK_IMPORTED_MODULE_0__);


const videoContent = document.querySelector('.video');

if (videoContent) {
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  const firstScriptTag = document.querySelector('script');
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

const generateURL = (id) => {
  const query = '?rel=0&showinfo=0&autoplay=1&enablejsapi=1'; // Обязательно дописываем &enablejsapi=1 для работы с youtube API.

  return `https://www.youtube.com/embed/${id}${query}`;
};

const createIframe = (id) => {
  const iframe = document.createElement('iframe');

  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', 'autoplay');
  iframe.setAttribute('src', generateURL(id));
  iframe.classList.add('video__media');
  iframe.id = 'youtube';

  return iframe;
};

const parseMediaURL = (media) => {
  const regexp = /https:\/\/i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]+)\/maxresdefault\.jpg/i;
  const url = media.src;
  const match = url.match(regexp);

  return match[1];
};

let player;
const youtubePauseInit = () => {
  const info = document.querySelector('.treatise__video-info');
  if (info) {
    const onPlayerReady = () => {
      const durationTime = Number(player.getDuration());
      let currentTime = Number(player.getCurrentTime());
      let leftTime = durationTime - currentTime;
      // const durationTimeContainer = info.querySelector('.treatise__time-duration');
      // if (durationTimeContainer) {
      //   durationTimeContainer.style.display = 'block';
      //   const durationTimeInFormat = [(`00${Math.floor(durationTime / 3600)}`).slice(-2), (`00${Math.floor(durationTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(durationTime % 60)}`).slice(-2)].join(':'); // Общая длительность в формате HH:MM:SS
      //   durationTimeContainer.textContent = durationTimeInFormat;
      // }
      // const currentTimeContainer = info.querySelector('.treatise__time-current');
      // if (currentTimeContainer) {
      //   currentTimeContainer.style.display = 'block';
      //   setInterval(() => {
      //     currentTime = Number(player.getCurrentTime());
      //     const currentTimeInFormat = [(`00${Math.floor(currentTime / 3600)}`).slice(-2), (`00${Math.floor(currentTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(currentTime % 60)}`).slice(-2)].join(':'); // Текущее время в формате HH:MM:SS
      //     currentTimeContainer.textContent = currentTimeInFormat;
      //   }, 1000);
      // }
      const leftTimeContainer = info.querySelector('.treatise__time-left');
      if (leftTimeContainer) {
        leftTimeContainer.style.display = 'block';
        setInterval(() => {
          currentTime = Number(player.getCurrentTime());
          leftTime = durationTime - currentTime;
          const leftTimeInFormat = [(`00${Math.floor(leftTime / 3600)}`).slice(-2), (`00${Math.floor(leftTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(leftTime % 60)}`).slice(-2)].join(':'); // Оставшееся время в формате HH:MM:SS
          leftTimeContainer.textContent = leftTimeInFormat;
        }, 1000);
      }
    };

    const onPlayerStateChange = (event) => {
      if (event.data == YT.PlayerState.ENDED) {
        const treatise = document.querySelector('.treatise');
        if (treatise) {
          treatise.querySelector('.treatise__finish').removeAttribute('disabled');
        }
      }
    }

    const onYouTubePlayerAPIReady = () => {
      player = new YT.Player('youtube', {
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
        },
      });
    };

    onYouTubePlayerAPIReady();
  }
};

const setupVideo = (video) => {
  const link = video.querySelector('.video__link');
  const media = video.querySelector('.video__media');
  const button = video.querySelector('.video__button');
  const id = parseMediaURL(media);

  video.addEventListener('click', () => {
    const iframe = createIframe(id);

    link.remove();
    button.remove();
    video.appendChild(iframe);
    setTimeout(youtubePauseInit, 500); // Вызываем функцию для работы с youtube API, используем setTimeout чтобы дать данным загрузиться.
  });

  link.removeAttribute('href');
  video.classList.add('video--enabled');
};

const findVideos = () => {
  document.querySelectorAll('.video__wrapper').forEach((el) => {
    setupVideo(el);
  });
};

findVideos();

/* harmony default export */ __webpack_exports__["default"] = (findVideos);


/***/ }),
/* 57 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(58);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 58 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 59 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "summonAlert", function() { return summonAlert; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "removeAlert", function() { return removeAlert; });
/* harmony import */ var _alert_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(60);
/* harmony import */ var _alert_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_alert_scss__WEBPACK_IMPORTED_MODULE_0__);

// Логика для отрисовки инф.сообщений
const body = document.querySelector('.alert-wrapper');

const summonAlert = (template) => {
  const alertName = template.slice(1);
  const templateContent = document.querySelector(`#${alertName}`).content.cloneNode(true);
  const alert = templateContent.querySelector(`.${alertName}`);
  const close = alert.querySelector('.alert__close');

  const hideAlert = () => {
    alert.classList.add('alert--back-bounce');
  };

  const closeAlert = () => {
    alert.remove();
  };

  if (close) {
    close.addEventListener('click', () => {
      closeAlert();
    });
  }

  body.append(templateContent);
  alert.classList.add('alert--bounce');

  let h;
  let c;
  const hideAlertTimeout = setTimeout(() => {
    hideAlert();
  }, 10000);
  const closeAlertTimeout = setTimeout(() => {
    closeAlert();
  }, 12500);

  alert.addEventListener('mouseleave', () => {
    h = setTimeout(() => {
      hideAlert();
    }, 3000);
    c = setTimeout(() => {
      closeAlert();
    }, 5500);
  });

  alert.addEventListener('mouseenter', () => {
    clearTimeout(hideAlertTimeout);
    clearTimeout(closeAlertTimeout);
    clearTimeout(h);
    clearTimeout(c);
    alert.classList.remove('alert--back-bounce');
  });
};

const removeAlert = (template) => {
  const templateContent = document.querySelector(`${template}`);

  templateContent.remove();
};




/***/ }),
/* 60 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(61);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 61 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 62 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _recall_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(63);
/* harmony import */ var _recall_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_recall_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var flatpickr__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(65);
/* harmony import */ var flatpickr_dist_l10n_ru__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(73);
/* harmony import */ var flatpickr_dist_l10n_ru__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(flatpickr_dist_l10n_ru__WEBPACK_IMPORTED_MODULE_2__);




// Логика для интерактивного label когда input, textarea в фокусе или не пустные.
const getFocusOnInput = (form) => {
  const recall = document.querySelector(form);
  if (recall) {
    recall.querySelectorAll('input, textarea').forEach((el) => {
      el.addEventListener('focusin', () => {
        el.parentElement.querySelector('label').classList.add('recall__label--focused');
      });

      el.addEventListener('focusout', () => {
        if (!el.value) {
          el.parentElement.querySelector('label').classList.remove('recall__label--focused');
        }
      });
    });
  }
};

const datepicker = document.querySelector('.recall__input--date');

if (datepicker) {
  const datepickerFooter = document.createElement('div');
  datepickerFooter.classList.add('flatpickr-calendar__footer');

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.classList.add('button');
  resetButton.textContent = 'Сбросить';

  datepickerFooter.append(resetButton);

  const picker = Object(flatpickr__WEBPACK_IMPORTED_MODULE_1__["default"])('.recall__input--date', {
    locale: flatpickr_dist_l10n_ru__WEBPACK_IMPORTED_MODULE_2__["Russian"],
    minDate: 'today',
    dateFormat: 'd.m.Y',
    disableMobile: true,
    allowInput: true,
    onChange: () => {
      if (!datepicker.value) {
        datepicker.parentElement.querySelector('label').classList.remove('recall__label--focused');
      } else {
        datepicker.parentElement.querySelector('label').classList.add('recall__label--focused');
      }
    },
  });

  picker.calendarContainer.append(datepickerFooter);

  resetButton.addEventListener('click', () => {
    picker.clear();
  });
}

const timepicker = document.querySelector('.recall__input--time');

if (timepicker) {
  const timepickerFooter = document.createElement('div');
  timepickerFooter.classList.add('flatpickr-calendar__footer');

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.classList.add('button');
  resetButton.textContent = 'Сбросить';

  timepickerFooter.append(resetButton);

  const picker = Object(flatpickr__WEBPACK_IMPORTED_MODULE_1__["default"])('.recall__input--time', {
    locale: flatpickr_dist_l10n_ru__WEBPACK_IMPORTED_MODULE_2__["Russian"],
    enableTime: true,
    noCalendar: true,
    dateFormat: 'H:i',
    time_24hr: true,
    disableMobile: true,
    allowInput: true,
    onChange: () => {
      if (!timepicker.value) {
        timepicker.parentElement.querySelector('label').classList.remove('recall__label--focused');
      } else {
        timepicker.parentElement.querySelector('label').classList.add('recall__label--focused');
      }
    },
  });

  picker.calendarContainer.append(timepickerFooter);

  resetButton.addEventListener('click', () => {
    picker.clear();
  });
}

/* harmony default export */ __webpack_exports__["default"] = (getFocusOnInput);


/***/ }),
/* 63 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(64);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 64 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 65 */,
/* 66 */,
/* 67 */,
/* 68 */,
/* 69 */,
/* 70 */,
/* 71 */,
/* 72 */,
/* 73 */,
/* 74 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _cookie_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(75);
/* harmony import */ var _cookie_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_cookie_scss__WEBPACK_IMPORTED_MODULE_0__);


const setCookie = (name, value) => {
  const updatedCookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)};path=/;max-age=31536000;`;
  document.cookie = updatedCookie;
};

const getCookie = (name) => {
  const matches = document.cookie.match(new RegExp(`(?:^|; )${name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1')}=([^;]*)`));
  return matches ? decodeURIComponent(matches[1]) : undefined;
};

const showMessage = () => {
  window.Corners5ProjectLayout.summonPopUp('#cookie', false);
  const closeButton = document.querySelector('.cookie__button');

  closeButton.addEventListener('click', () => {
    setCookie('agreeCookie', true);
  });
};

const cookie = () => {
  const result = getCookie('agreeCookie');
  if (result === undefined) {
    showMessage();
  }
};

cookie();


/***/ }),
/* 75 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(76);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 76 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 77 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _widget_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(78);
/* harmony import */ var _widget_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_widget_scss__WEBPACK_IMPORTED_MODULE_0__);


const widget = document.querySelector('.widget');
if (widget) {
  const widgetClose = widget.querySelector('.widget__close');
  const widgetOverlay = widget.querySelector('.widget__overlay');
  const body = document.querySelector('body');

  const getWidgetWork = () => {
    const isActive = widget.classList.contains('widget--active');
    if (!isActive) {
      widget.classList.add('widget--active');
      widgetClose.classList.add('widget__close--active');
      body.classList.add('fixed');
    } else {
      widget.classList.remove('widget--active');
      widgetClose.classList.remove('widget__close--active');
      body.classList.remove('fixed');
    }
  };

  widgetClose.addEventListener('click', () => {
    getWidgetWork();
  });

  widgetOverlay.addEventListener('click', () => {
    getWidgetWork();
  });

  const currentPage = window.location.pathname.split('/').pop();
  const links = widget.querySelectorAll('li a');
  links.forEach((link) => {
    const page = link.href.split('/').pop();
    if (page === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}


/***/ }),
/* 78 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(79);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 79 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 80 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _up_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(81);
/* harmony import */ var _up_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_up_scss__WEBPACK_IMPORTED_MODULE_0__);


const up = document.querySelector('.up');
const scrollableHeight = 400;
let scrollPosition = 0;

if (up) {
  up.addEventListener('click', () => {
    window.scroll(0, 0);
  });

  window.addEventListener('scroll', () => {
    if (window.pageYOffset <= scrollPosition && window.pageYOffset >= scrollableHeight) {
      up.classList.add('up--visible');
      scrollPosition = window.pageYOffset;
    } else {
      up.classList.remove('up--visible');
      scrollPosition = window.pageYOffset;
    }
  });
}


/***/ }),
/* 81 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(82);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 82 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 83 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _button_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(84);
/* harmony import */ var _button_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_button_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 84 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(85);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 85 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 86 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _accordion_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(87);
/* harmony import */ var _accordion_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_accordion_scss__WEBPACK_IMPORTED_MODULE_0__);


const accordions = document.querySelectorAll('.accordion');
if (accordions) {
  accordions.forEach((accordion) => {
    const button = accordion.querySelector('.accordion__title');
    button.addEventListener('click', () => {
      // Проверяем открыт ли блок, по которому кликнули.
      if (button.parentElement.classList.contains('accordion--active')) {
        button.parentElement.classList.remove('accordion--active');
        button.nextElementSibling.style.maxHeight = '';
      } else {
        // Находим все открытые блоки чтобы скрыть их.
        document.querySelectorAll('.accordion--active').forEach((item) => {
          const activeAccordion = item;
          activeAccordion.classList.remove('accordion--active');
          activeAccordion.querySelector('.accordion__inner').style.maxHeight = '';
        });

        button.parentElement.classList.add('accordion--active');
        button.nextElementSibling.style.maxHeight = `${button.nextElementSibling.firstElementChild.offsetHeight}px`;
      }
    });
  });
}


/***/ }),
/* 87 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(88);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 88 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 89 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _swiper_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(90);
/* harmony import */ var _swiper_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_swiper_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 90 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(91);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 91 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 92 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modal_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(93);
/* harmony import */ var _modal_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_modal_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 93 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(94);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 94 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 95 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _header_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(96);
/* harmony import */ var _header_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_header_scss__WEBPACK_IMPORTED_MODULE_0__);


const body = document.querySelector('body');
const header = document.querySelector('header');
if (header) {
  // Скрывает шапку при скроле вниз
  const hideHeaderOnMove = () => {
    let scrollPosition = 0;
    let hideChecker = 0;
    let showChecker = 0;
    window.addEventListener('scroll', () => {
      if (window.pageYOffset >= scrollPosition && window.pageYOffset >= header.offsetHeight) {
        showChecker = 0;
        hideChecker += (window.pageYOffset - scrollPosition);
        scrollPosition = window.pageYOffset;
      } else {
        showChecker += (scrollPosition - window.pageYOffset);
        hideChecker = 0;
        scrollPosition = window.pageYOffset;
      }

      if (showChecker >= 120) {
        header.classList.remove('header--hidden');
        hideChecker = 0;
      } else if (hideChecker >= 120) {
        header.classList.add('header--hidden');
      }
    });
  };

  hideHeaderOnMove();

  const burger = document.querySelector('.header__burger');
  // Закрывает все пункты меню
  const menuOff = () => {
    header.classList.remove('header--active');
    body.classList.remove('static');
    header.querySelectorAll('.header__sub-container--show').forEach((el) => {
      el.classList.remove('header__sub-container--show');
    });
  };

  burger.addEventListener('click', () => {
    if (header.classList.contains('header--active')) {
      menuOff();
    } else {
      header.classList.add('header--active');
      body.classList.add('static');
    }
  });

  header.querySelectorAll('.header__sub-arrow').forEach((btn) => {
    const buttonSubmenu = btn;
    const subListContainer = buttonSubmenu.nextElementSibling;
    buttonSubmenu.addEventListener('click', () => {
      subListContainer.classList.add('header__sub-container--show');
      subListContainer.querySelector('.header__sub-back').onclick = () => {
        subListContainer.classList.remove('header__sub-container--show');
      };
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
      menuOff();
    }
  });
}


/***/ }),
/* 96 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(97);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 97 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 98 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _footer_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(99);
/* harmony import */ var _footer_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_footer_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 99 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(100);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 100 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 101 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _breadcrumbs_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(102);
/* harmony import */ var _breadcrumbs_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_breadcrumbs_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 102 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(103);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 103 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 104 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _title_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(105);
/* harmony import */ var _title_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_title_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 105 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(106);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 106 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 107 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _alert_wrapper_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(108);
/* harmony import */ var _alert_wrapper_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_alert_wrapper_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 108 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(109);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 109 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 110 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _map_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(111);
/* harmony import */ var _map_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_map_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 111 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(112);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 112 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 113 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _header_padding_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(114);
/* harmony import */ var _header_padding_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_header_padding_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 114 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(115);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 115 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 116 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _social_link_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(117);
/* harmony import */ var _social_link_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_social_link_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 117 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(118);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 118 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 119 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _promo_main_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(120);
/* harmony import */ var _promo_main_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_promo_main_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(122);



swiper__WEBPACK_IMPORTED_MODULE_1__["default"].use([swiper__WEBPACK_IMPORTED_MODULE_1__["Autoplay"], swiper__WEBPACK_IMPORTED_MODULE_1__["Navigation"], swiper__WEBPACK_IMPORTED_MODULE_1__["Pagination"]]);

const mainSlider = document.querySelector('.promo-main__slider');

if (mainSlider) {
  const newsSliderNolint = new swiper__WEBPACK_IMPORTED_MODULE_1__["default"](mainSlider, {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    speed: 1000,
    navigation: {
      nextEl: '.promo-main__arrow--next',
      prevEl: '.promo-main__arrow--prev',
    },
    pagination: {
      el: '.promo-main__pagination',
      type: 'bullets',
      // bulletClass: 'promo-main__bullet',
      // bulletActiveClass: 'promo-main__bullet--active',
    },
  });
}


/***/ }),
/* 120 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(121);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 121 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 122 */,
/* 123 */,
/* 124 */,
/* 125 */,
/* 126 */,
/* 127 */,
/* 128 */,
/* 129 */,
/* 130 */,
/* 131 */,
/* 132 */,
/* 133 */,
/* 134 */,
/* 135 */,
/* 136 */,
/* 137 */,
/* 138 */,
/* 139 */,
/* 140 */,
/* 141 */,
/* 142 */,
/* 143 */,
/* 144 */,
/* 145 */,
/* 146 */,
/* 147 */,
/* 148 */,
/* 149 */,
/* 150 */,
/* 151 */,
/* 152 */,
/* 153 */,
/* 154 */,
/* 155 */,
/* 156 */,
/* 157 */,
/* 158 */,
/* 159 */,
/* 160 */,
/* 161 */,
/* 162 */,
/* 163 */,
/* 164 */,
/* 165 */,
/* 166 */,
/* 167 */,
/* 168 */,
/* 169 */,
/* 170 */,
/* 171 */,
/* 172 */,
/* 173 */,
/* 174 */,
/* 175 */,
/* 176 */,
/* 177 */,
/* 178 */,
/* 179 */,
/* 180 */,
/* 181 */,
/* 182 */,
/* 183 */,
/* 184 */,
/* 185 */,
/* 186 */,
/* 187 */,
/* 188 */,
/* 189 */,
/* 190 */,
/* 191 */,
/* 192 */,
/* 193 */,
/* 194 */,
/* 195 */,
/* 196 */,
/* 197 */,
/* 198 */,
/* 199 */,
/* 200 */,
/* 201 */,
/* 202 */,
/* 203 */,
/* 204 */,
/* 205 */,
/* 206 */,
/* 207 */,
/* 208 */,
/* 209 */,
/* 210 */,
/* 211 */,
/* 212 */,
/* 213 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _post_title_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(214);
/* harmony import */ var _post_title_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_post_title_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 214 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(215);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 215 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 216 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _content_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(217);
/* harmony import */ var _content_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_content_scss__WEBPACK_IMPORTED_MODULE_0__);


const body = document.querySelector('body');
const contentNav = document.querySelector('.content__nav');
if (contentNav) {
  const contentNavToggle = contentNav.querySelector('.content__nav-toggle');
  contentNavToggle.addEventListener('click', () => {
    if (contentNav.classList.contains('content__nav--active')) {
      contentNav.classList.remove('content__nav--active');
      body.classList.remove('static');
    } else {
      contentNav.classList.add('content__nav--active');
      body.classList.add('static');
    }
  });
}


/***/ }),
/* 217 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(218);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 218 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 219 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _how_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(220);
/* harmony import */ var _how_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_how_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(122);



swiper__WEBPACK_IMPORTED_MODULE_1__["default"].use([swiper__WEBPACK_IMPORTED_MODULE_1__["Navigation"], swiper__WEBPACK_IMPORTED_MODULE_1__["Pagination"], swiper__WEBPACK_IMPORTED_MODULE_1__["EffectFade"]]);
const promoSlider = document.querySelector('.how');
if (promoSlider) {
  let howSliderNolint;
  if (window.innerWidth < 992) {
    howSliderNolint = new swiper__WEBPACK_IMPORTED_MODULE_1__["default"]('.how__slider', {
      // Optional parameters
      direction: 'horizontal',
      loop: false,
      slidesPerView: 1,
      spaceBetween: 0,
      on: {
        destroy: () => {
          console.log('slider destroy');
        },
        init: () => {
          console.log('slider init');
        },
      },

      // Responsive breakpoints
      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        560: {
          slidesPerView: 2,
        },
        800: {
          slidesPerView: 3,
        }
      },
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth < 992 && !howSliderNolint) {
      howSliderNolint = new swiper__WEBPACK_IMPORTED_MODULE_1__["default"]('.how__slider', {
        // Optional parameters
        direction: 'horizontal',
        loop: false,
        slidesPerView: 1,
        spaceBetween: 0,
        on: {
          destroy: () => {
            console.log('slider destroy');
          },
          init: () => {
            console.log('slider init');
          },
        },

        // Responsive breakpoints
        breakpoints: {
          320: {
            slidesPerView: 1,
          },
          560: {
            slidesPerView: 2,
          },
          800: {
            slidesPerView: 3,
          },
        },
      });
    } else if (window.innerWidth > 991) {
      if (howSliderNolint) {
        howSliderNolint.forEach((s) => {
          s.destroy();
        });
        howSliderNolint = undefined;
      }
    }
  });

  const buttons = promoSlider.querySelectorAll('.how__title-button');
  const wrappers = promoSlider.querySelectorAll('.how__wrapper');
  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (!btn.classList.contains('how__title-button--active')) {
        promoSlider.querySelectorAll('.how__title-button--active').forEach((active) => {
          active.classList.remove('how__title-button--active');
        });
        promoSlider.querySelectorAll('.how__wrapper--active').forEach((active) => {
          active.classList.remove('how__wrapper--active');
        });
        btn.classList.add('how__title-button--active');
        wrappers[index].classList.add('how__wrapper--active');
        if (howSliderNolint) {
          howSliderNolint.forEach((slider) => {
            slider.update();
          });
        }
      }
    });
  });
}


/***/ }),
/* 220 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(221);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 221 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 222 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _advantages_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(223);
/* harmony import */ var _advantages_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_advantages_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 223 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(224);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 224 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 225 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _statistics_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(226);
/* harmony import */ var _statistics_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_statistics_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 226 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(227);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 227 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 228 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _reviews_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(229);
/* harmony import */ var _reviews_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_reviews_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(122);



swiper__WEBPACK_IMPORTED_MODULE_1__["default"].use([swiper__WEBPACK_IMPORTED_MODULE_1__["Navigation"], swiper__WEBPACK_IMPORTED_MODULE_1__["Pagination"]]);

const reviewsSlider = document.querySelector('.reviews__slider');
if (reviewsSlider) {
  const documentsSliderNolint = new swiper__WEBPACK_IMPORTED_MODULE_1__["default"](reviewsSlider, {
    // Optional parameters
    direction: 'horizontal',
    // loop: true,
    slidesPerView: 3,
    spaceBetween: 30,

    // If we need pagination
    pagination: {
      el: '.reviews__pagination',
      type: 'bullets',
      // bulletClass: 'reviews__bullet',
      // bulletActiveClass: 'reviews__bullet--active',
    },

    // Navigation arrows
    navigation: {
      nextEl: '.reviews__arrow--next',
      prevEl: '.reviews__arrow--prev',
      disabledClass: 'swiper-button-disabled',
    },

    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      660: {
        slidesPerView: 2,
      },
      991: {
        slidesPerView: 2,
      },
      1142: {
        slidesPerView: 3,
      },
    },
  });
}


/***/ }),
/* 229 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(230);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 230 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 231 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _seo_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(232);
/* harmony import */ var _seo_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_seo_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 232 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(233);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 233 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 234 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _article_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(235);
/* harmony import */ var _article_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_article_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 235 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(236);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 236 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 237 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _arrow_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(238);
/* harmony import */ var _arrow_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_arrow_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 238 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(239);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 239 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 240 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _questions_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(241);
/* harmony import */ var _questions_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_questions_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 241 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(242);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 242 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 243 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _vacancies_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(244);
/* harmony import */ var _vacancies_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_vacancies_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 244 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(245);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 245 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 246 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _error_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(247);
/* harmony import */ var _error_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_error_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 247 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(248);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 248 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 249 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _privacy_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(250);
/* harmony import */ var _privacy_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_privacy_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 250 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(251);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 251 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 252 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _contacts_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(253);
/* harmony import */ var _contacts_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_contacts_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 253 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(254);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 254 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 255 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _directions_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(256);
/* harmony import */ var _directions_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_directions_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 256 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(257);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 257 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 258 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _copy_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(259);
/* harmony import */ var _copy_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_copy_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 259 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(260);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 260 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 261 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _orders_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(262);
/* harmony import */ var _orders_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_orders_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(122);



swiper__WEBPACK_IMPORTED_MODULE_1__["default"].use([swiper__WEBPACK_IMPORTED_MODULE_1__["Navigation"], swiper__WEBPACK_IMPORTED_MODULE_1__["Pagination"]]);

const ordersSlider = document.querySelector('.orders__slider');
if (ordersSlider) {
  const documentsSliderNolint = new swiper__WEBPACK_IMPORTED_MODULE_1__["default"](ordersSlider, {
    // Optional parameters
    direction: 'horizontal',
    // loop: true,
    slidesPerView: 3,
    spaceBetween: 30,

    // If we need pagination
    pagination: {
      el: '.orders__pagination',
      type: 'bullets',
      // bulletClass: 'orders__bullet',
      // bulletActiveClass: 'orders__bullet--active',
    },

    // Navigation arrows
    navigation: {
      nextEl: '.orders__arrow--next',
      prevEl: '.orders__arrow--prev',
      disabledClass: 'swiper-button-disabled',
    },

    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      660: {
        slidesPerView: 2,
      },
      991: {
        slidesPerView: 2,
      },
      1142: {
        slidesPerView: 3,
      },
    },
  });
}


/***/ }),
/* 262 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(263);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 263 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 264 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _discount_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(265);
/* harmony import */ var _discount_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_discount_scss__WEBPACK_IMPORTED_MODULE_0__);


const discount = document.querySelector('.discount');
if (discount) {
  const button = discount.querySelector('.discount__button');
  const ticket = discount.querySelector('.discount__content');

  document.addEventListener('click', (evt) => {
    if (evt.target !== ticket
      && ticket.classList.contains('discount__content--active')
      && evt.target !== button) {
      ticket.classList.remove('discount__content--active');
    }
  });

  button.addEventListener('click', () => {
    if (window.innerWidth < 992) {
      ticket.classList.toggle('discount__content--active');
    }
  });
}


/***/ }),
/* 265 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(266);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 266 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 267 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _checkout_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(268);
/* harmony import */ var _checkout_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_checkout_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 268 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(269);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 269 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 270 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _flatpickr_calendar_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(271);
/* harmony import */ var _flatpickr_calendar_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_flatpickr_calendar_scss__WEBPACK_IMPORTED_MODULE_0__);


/***/ }),
/* 271 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(272);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 272 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 273 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _service_card_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(274);
/* harmony import */ var _service_card_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_service_card_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 274 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(275);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 275 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 276 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _transport_card_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(277);
/* harmony import */ var _transport_card_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_transport_card_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 277 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(278);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 278 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 279 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _document_card_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(280);
/* harmony import */ var _document_card_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_document_card_scss__WEBPACK_IMPORTED_MODULE_0__);


const inner = document.querySelectorAll('.document-card__inner');

window.addEventListener('load', () => {
  inner.forEach((el) => {
    const document = el.querySelector('img');
    const documentHeight = document.naturalHeight;
    const documentWidth = document.naturalWidth;
    if (documentWidth > documentHeight) {
      el.classList.add('document-card__inner--horizontal');
    } else {
      el.classList.remove('document-card__inner--horizontal');
    }
  });
});


/***/ }),
/* 280 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(281);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 281 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 282 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _how_card_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(283);
/* harmony import */ var _how_card_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_how_card_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 283 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(284);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 284 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ }),
/* 285 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _order_card_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(286);
/* harmony import */ var _order_card_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_order_card_scss__WEBPACK_IMPORTED_MODULE_0__);



/***/ }),
/* 286 */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(25);
            var content = __webpack_require__(287);

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),
/* 287 */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin

/***/ })
/******/ ]);