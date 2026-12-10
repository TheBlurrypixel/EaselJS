/*
* definitions
* Visit http://createjs.com/ for documentation, updates and examples.
*
* Copyright (c) 2010 gskinner.com, inc.
*
* Permission is hereby granted, free of charge, to any person
* obtaining a copy of this software and associated documentation
* files (the "Software"), to deal in the Software without
* restriction, including without limitation the rights to use,
* copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the
* Software is furnished to do so, subject to the following
* conditions:
*
* The above copyright notice and this permission notice shall be
* included in all copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
* EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
* OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
* NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
* HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
* WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
* FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
* OTHER DEALINGS IN THE SOFTWARE.
*/

/**
 * @module CreateJS
 */

// namespace:
this.createjs = this.createjs||{};

(function() {
	"use strict";

	/**
	 * @class Debug Color Constants
	 */

	/**
	 * Unique constants used for indexing object properties
	*/
	var SYMBOLS = {
		PROTECTED_DRAW: Symbol('protectedDraw'),
		PROTECTED_CONTAINER_DRAW: Symbol('protectedContainerDraw'),
		SPRITE: Symbol('sprite'),
		BITMAPSWAP: Symbol('bitmapswap'),
		CHILDREN: Symbol('children'),
		WEBGLRENDERSTYLE: Symbol('_webGLRenderStyle'),
		SPRITESHEET: Symbol('spriteSheet'),
		CURRENTFRAME: Symbol('currentFrame'),
		TICKENABLED: Symbol('tickEnabled'),
		TICKCHILDREN: Symbol('tickChildren'),
		SPRITE_TICK: Symbol('spriteTick'),
		ADDCHILDAT: Symbol('addChildAt'),
		COMPONENT_DRAW: Symbol('componentDraw'),
		DETACH_FUNC: Symbol('detachFunc'),
		GET_FRAME: Symbol('getFrame'),
		AUDIO_UNLOCK: Symbol('audioUnlock'),
		IS_FILE_XHR: Symbol('isFileXHRSupported'),
		ALERT: Symbol('alert'),
		KNOCKOFF: Symbol('knockoff'),
		UPDATETIMELINE: Symbol('updateTimeline'),
		SPRITE_COLOR: Symbol('spriteColor'),
		CACHE_COLOR: Symbol('cacheColor'),
		WARNING_COLORS: Symbol('warningColors'),
		BITMAPCACHE: Symbol('bitmapCache')
	};

	createjs.spriteColor = createjs[SYMBOLS.SPRITE_COLOR] = "#FF00FF";
	createjs.cacheColor = createjs[SYMBOLS.CACHE_COLOR] = "#8800FF";
	createjs.warningColors = createjs[SYMBOLS.WARNING_COLORS] = 0;
	createjs.SYMBOLS = SYMBOLS;
}());


