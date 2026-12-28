// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
// ../gdx/rules/build/dist/js/productionLibrary/kotlin-kotlin-stdlib.js
var require_kotlin_kotlin_stdlib = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var define;
	(function() {
		if (typeof globalThis === "object") return;
		Object.defineProperty(Object.prototype, "__magic__", {
			get: function() {
				return this;
			},
			configurable: true
		});
		__magic__.globalThis = __magic__;
		delete Object.prototype.__magic__;
	})();
	if (typeof Math.imul === "undefined") Math.imul = function imul(a, b) {
		return (a & 0xffff0000) * (b & 65535) + (a & 65535) * (b | 0) | 0;
	};
	if (typeof ArrayBuffer.isView === "undefined") ArrayBuffer.isView = function(a) {
		return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
	};
	if (typeof Math.clz32 === "undefined") Math.clz32 = function(log, LN2) {
		return function(x) {
			var asUint = x >>> 0;
			if (asUint === 0) return 32;
			return 31 - (log(asUint) / LN2 | 0) | 0;
		};
	}(Math.log, Math.LN2);
	(function(factory) {
		if (typeof define === "function" && define.amd) define(["exports"], factory);
		else if (typeof exports === "object") factory(module.exports);
		else globalThis["kotlin-kotlin-stdlib"] = factory(typeof globalThis["kotlin-kotlin-stdlib"] === "undefined" ? {} : globalThis["kotlin-kotlin-stdlib"]);
	})(function(_) {
		"use strict";
		var imul = Math.imul;
		var isView = ArrayBuffer.isView;
		var clz32 = Math.clz32;
		initMetadataForInterface(CharSequence, "CharSequence");
		initMetadataForClass(Number_0, "Number");
		initMetadataForClass(asIterable$$inlined$Iterable$1);
		initMetadataForClass(Char, "Char");
		initMetadataForInterface(Collection, "Collection");
		initMetadataForInterface(KtList, "List", VOID, VOID, [Collection]);
		initMetadataForCompanion(Companion);
		initMetadataForClass(Enum, "Enum");
		initMetadataForCompanion(Companion_0);
		initMetadataForClass(Long, "Long", VOID, Number_0);
		initMetadataForInterface(FunctionAdapter, "FunctionAdapter");
		initMetadataForObject(Digit, "Digit");
		initMetadataForInterface(Comparator, "Comparator");
		initMetadataForObject(Unit, "Unit");
		initMetadataForClass(AbstractCollection, "AbstractCollection", VOID, VOID, [Collection]);
		initMetadataForClass(AbstractMutableCollection, "AbstractMutableCollection", VOID, AbstractCollection, [AbstractCollection, Collection]);
		initMetadataForClass(IteratorImpl, "IteratorImpl");
		initMetadataForClass(ListIteratorImpl, "ListIteratorImpl", VOID, IteratorImpl);
		initMetadataForClass(AbstractMutableList, "AbstractMutableList", VOID, AbstractMutableCollection, [
			AbstractMutableCollection,
			KtList,
			Collection
		]);
		initMetadataForCompanion(Companion_1);
		initMetadataForClass(ArrayList, "ArrayList", ArrayList_init_$Create$, AbstractMutableList, [
			AbstractMutableList,
			KtList,
			Collection
		]);
		initMetadataForClass(Exception, "Exception", Exception_init_$Create$, Error);
		initMetadataForClass(RuntimeException, "RuntimeException", RuntimeException_init_$Create$, Exception);
		initMetadataForClass(IllegalArgumentException, "IllegalArgumentException", IllegalArgumentException_init_$Create$, RuntimeException);
		initMetadataForClass(IllegalStateException, "IllegalStateException", IllegalStateException_init_$Create$, RuntimeException);
		initMetadataForClass(UnsupportedOperationException, "UnsupportedOperationException", UnsupportedOperationException_init_$Create$, RuntimeException);
		initMetadataForClass(NoSuchElementException, "NoSuchElementException", NoSuchElementException_init_$Create$, RuntimeException);
		initMetadataForClass(IndexOutOfBoundsException, "IndexOutOfBoundsException", IndexOutOfBoundsException_init_$Create$, RuntimeException);
		initMetadataForClass(ArithmeticException, "ArithmeticException", ArithmeticException_init_$Create$, RuntimeException);
		initMetadataForClass(NumberFormatException, "NumberFormatException", NumberFormatException_init_$Create$, IllegalArgumentException);
		initMetadataForClass(NoWhenBranchMatchedException, "NoWhenBranchMatchedException", NoWhenBranchMatchedException_init_$Create$, RuntimeException);
		initMetadataForClass(ClassCastException, "ClassCastException", ClassCastException_init_$Create$, RuntimeException);
		initMetadataForClass(StringBuilder, "StringBuilder", StringBuilder_init_$Create$, VOID, [CharSequence]);
		initMetadataForClass(sam$kotlin_Comparator$0, "sam$kotlin_Comparator$0", VOID, VOID, [Comparator, FunctionAdapter]);
		initMetadataForClass(IteratorImpl_0, "IteratorImpl");
		initMetadataForClass(ListIteratorImpl_0, "ListIteratorImpl", VOID, IteratorImpl_0);
		initMetadataForCompanion(Companion_2);
		initMetadataForClass(AbstractList, "AbstractList", VOID, AbstractCollection, [AbstractCollection, KtList]);
		initMetadataForObject(EmptyList, "EmptyList", VOID, VOID, [KtList]);
		initMetadataForObject(EmptyIterator, "EmptyIterator");
		initMetadataForClass(IntIterator, "IntIterator");
		initMetadataForClass(EnumEntriesList, "EnumEntriesList", VOID, AbstractList, [KtList, AbstractList]);
		initMetadataForClass(Random, "Random");
		initMetadataForObject(Default, "Default", VOID, Random);
		initMetadataForCompanion(Companion_3);
		initMetadataForClass(XorWowRandom, "XorWowRandom", VOID, Random);
		initMetadataForCompanion(Companion_4);
		initMetadataForClass(IntProgression, "IntProgression");
		initMetadataForClass(IntRange, "IntRange", VOID, IntProgression);
		initMetadataForClass(IntProgressionIterator, "IntProgressionIterator", VOID, IntIterator);
		initMetadataForCompanion(Companion_5);
		initMetadataForClass(DelimitedRangesSequence$iterator$1);
		initMetadataForClass(DelimitedRangesSequence, "DelimitedRangesSequence");
		initMetadataForCompanion(Companion_6);
		initMetadataForClass(Failure, "Failure");
		initMetadataForClass(Pair, "Pair");
		function CharSequence() {}
		function Number_0() {}
		function single(_this__u8e3s4) {
			var tmp;
			switch (_this__u8e3s4.length) {
				case 0: throw NoSuchElementException_init_$Create$_0("Array is empty.");
				case 1:
					tmp = _this__u8e3s4[0];
					break;
				default: throw IllegalArgumentException_init_$Create$_0("Array has more than one element.");
			}
			return tmp;
		}
		function lastIndexOf(_this__u8e3s4, element) {
			if (element == null) {
				var inductionVariable = _this__u8e3s4.length - 1 | 0;
				if (0 <= inductionVariable) do {
					var index = inductionVariable;
					inductionVariable = inductionVariable + -1 | 0;
					if (_this__u8e3s4[index] == null) return index;
				} while (0 <= inductionVariable);
			} else {
				var inductionVariable_0 = _this__u8e3s4.length - 1 | 0;
				if (0 <= inductionVariable_0) do {
					var index_0 = inductionVariable_0;
					inductionVariable_0 = inductionVariable_0 + -1 | 0;
					if (equals(element, _this__u8e3s4[index_0])) return index_0;
				} while (0 <= inductionVariable_0);
			}
			return -1;
		}
		function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
			separator = separator === VOID ? ", " : separator;
			prefix = prefix === VOID ? "" : prefix;
			postfix = postfix === VOID ? "" : postfix;
			limit = limit === VOID ? -1 : limit;
			truncated = truncated === VOID ? "..." : truncated;
			transform = transform === VOID ? null : transform;
			return joinTo(_this__u8e3s4, StringBuilder_init_$Create$(), separator, prefix, postfix, limit, truncated, transform).toString();
		}
		function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
			separator = separator === VOID ? ", " : separator;
			prefix = prefix === VOID ? "" : prefix;
			postfix = postfix === VOID ? "" : postfix;
			limit = limit === VOID ? -1 : limit;
			truncated = truncated === VOID ? "..." : truncated;
			transform = transform === VOID ? null : transform;
			buffer.d(prefix);
			var count = 0;
			var inductionVariable = 0;
			var last = _this__u8e3s4.length;
			$l$loop: while (inductionVariable < last) {
				var element = _this__u8e3s4[inductionVariable];
				inductionVariable = inductionVariable + 1 | 0;
				count = count + 1 | 0;
				if (count > 1) buffer.d(separator);
				if (limit < 0 || count <= limit) appendElement(buffer, element, transform);
				else break $l$loop;
			}
			if (limit >= 0 && count > limit) buffer.d(truncated);
			buffer.d(postfix);
			return buffer;
		}
		function getOrNull(_this__u8e3s4, index) {
			return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
		}
		function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
			separator = separator === VOID ? ", " : separator;
			prefix = prefix === VOID ? "" : prefix;
			postfix = postfix === VOID ? "" : postfix;
			limit = limit === VOID ? -1 : limit;
			truncated = truncated === VOID ? "..." : truncated;
			transform = transform === VOID ? null : transform;
			return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$(), separator, prefix, postfix, limit, truncated, transform).toString();
		}
		function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
			separator = separator === VOID ? ", " : separator;
			prefix = prefix === VOID ? "" : prefix;
			postfix = postfix === VOID ? "" : postfix;
			limit = limit === VOID ? -1 : limit;
			truncated = truncated === VOID ? "..." : truncated;
			transform = transform === VOID ? null : transform;
			buffer.d(prefix);
			var count = 0;
			var _iterator__ex2g4s = _this__u8e3s4.e();
			$l$loop: while (_iterator__ex2g4s.f()) {
				var element = _iterator__ex2g4s.g();
				count = count + 1 | 0;
				if (count > 1) buffer.d(separator);
				if (limit < 0 || count <= limit) appendElement(buffer, element, transform);
				else break $l$loop;
			}
			if (limit >= 0 && count > limit) buffer.d(truncated);
			buffer.d(postfix);
			return buffer;
		}
		function last(_this__u8e3s4) {
			if (_this__u8e3s4.h()) throw NoSuchElementException_init_$Create$_0("List is empty.");
			return _this__u8e3s4.i(get_lastIndex(_this__u8e3s4));
		}
		function dropLast(_this__u8e3s4, n) {
			if (!(n >= 0)) throw IllegalArgumentException_init_$Create$_0(toString_1("Requested element count " + n + " is less than zero."));
			return take(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.j() - n | 0, 0));
		}
		function plus(_this__u8e3s4, element) {
			var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + 1 | 0);
			result.n(_this__u8e3s4);
			result.o(element);
			return result;
		}
		function toMutableList(_this__u8e3s4) {
			return ArrayList_init_$Create$_1(_this__u8e3s4);
		}
		function toList(_this__u8e3s4) {
			if (isInterface(_this__u8e3s4, Collection)) {
				var tmp;
				switch (_this__u8e3s4.j()) {
					case 0:
						tmp = emptyList();
						break;
					case 1:
						var tmp_0;
						if (isInterface(_this__u8e3s4, KtList)) tmp_0 = _this__u8e3s4.i(0);
						else tmp_0 = _this__u8e3s4.e().g();
						tmp = listOf(tmp_0);
						break;
					default: tmp = toMutableList(_this__u8e3s4);
				}
				return tmp;
			}
			return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
		}
		function first(_this__u8e3s4) {
			if (_this__u8e3s4.h()) throw NoSuchElementException_init_$Create$_0("List is empty.");
			return _this__u8e3s4.i(0);
		}
		function take(_this__u8e3s4, n) {
			if (!(n >= 0)) throw IllegalArgumentException_init_$Create$_0(toString_1("Requested element count " + n + " is less than zero."));
			if (n === 0) return emptyList();
			if (isInterface(_this__u8e3s4, Collection)) {
				if (n >= _this__u8e3s4.j()) return toList(_this__u8e3s4);
				if (n === 1) return listOf(first_0(_this__u8e3s4));
			}
			var count = 0;
			var list = ArrayList_init_$Create$_0(n);
			var _iterator__ex2g4s = _this__u8e3s4.e();
			$l$loop: while (_iterator__ex2g4s.f()) {
				var item = _iterator__ex2g4s.g();
				list.o(item);
				count = count + 1 | 0;
				if (count === n) break $l$loop;
			}
			return optimizeReadOnlyList(list);
		}
		function toMutableList_0(_this__u8e3s4) {
			if (isInterface(_this__u8e3s4, Collection)) return toMutableList(_this__u8e3s4);
			return toCollection(_this__u8e3s4, ArrayList_init_$Create$());
		}
		function first_0(_this__u8e3s4) {
			if (isInterface(_this__u8e3s4, KtList)) return first(_this__u8e3s4);
			else {
				var iterator = _this__u8e3s4.e();
				if (!iterator.f()) throw NoSuchElementException_init_$Create$_0("Collection is empty.");
				return iterator.g();
			}
		}
		function toCollection(_this__u8e3s4, destination) {
			var _iterator__ex2g4s = _this__u8e3s4.e();
			while (_iterator__ex2g4s.f()) {
				var item = _iterator__ex2g4s.g();
				destination.o(item);
			}
			return destination;
		}
		function until(_this__u8e3s4, to) {
			if (to <= -0x80000000) return Companion_getInstance_4().p_1;
			return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
		}
		function coerceAtLeast(_this__u8e3s4, minimumValue) {
			return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
		}
		function downTo(_this__u8e3s4, to) {
			return Companion_instance_5.q(_this__u8e3s4, to, -1);
		}
		function coerceAtMost(_this__u8e3s4, maximumValue) {
			return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
		}
		function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
			if (minimumValue > maximumValue) throw IllegalArgumentException_init_$Create$_0("Cannot coerce value to an empty range: maximum " + maximumValue + " is less than minimum " + minimumValue + ".");
			if (_this__u8e3s4 < minimumValue) return minimumValue;
			if (_this__u8e3s4 > maximumValue) return maximumValue;
			return _this__u8e3s4;
		}
		function asIterable(_this__u8e3s4) {
			return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
		}
		function asIterable$$inlined$Iterable$1($this_asIterable) {
			this.r_1 = $this_asIterable;
		}
		protoOf(asIterable$$inlined$Iterable$1).e = function() {
			return this.r_1.e();
		};
		function _Char___init__impl__6a9atx(value) {
			return value;
		}
		function _get_value__a43j40($this) {
			return $this;
		}
		function Char__compareTo_impl_ypi4mb($this, other) {
			return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
		}
		function Char__minus_impl_a2frrh($this, other) {
			return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
		}
		function Char__toInt_impl_vasixd($this) {
			return _get_value__a43j40($this);
		}
		function toString($this) {
			return String.fromCharCode(_get_value__a43j40($this));
		}
		function Char() {}
		function KtList() {}
		function Collection() {}
		function Companion() {}
		function Enum(name, ordinal) {
			this.u_1 = name;
			this.v_1 = ordinal;
		}
		protoOf(Enum).w = function(other) {
			return compareTo(this.v_1, other.v_1);
		};
		protoOf(Enum).x = function(other) {
			return this.w(other instanceof Enum ? other : THROW_CCE());
		};
		protoOf(Enum).equals = function(other) {
			return this === other;
		};
		protoOf(Enum).toString = function() {
			return this.u_1;
		};
		function toString_0(_this__u8e3s4) {
			var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
			return tmp1_elvis_lhs == null ? "null" : tmp1_elvis_lhs;
		}
		function Companion_0() {
			Companion_instance_0 = this;
			this.y_1 = new Long(0, -0x80000000);
			this.z_1 = new Long(-1, 0x7fffffff);
			this.a1_1 = 8;
			this.b1_1 = 64;
		}
		var Companion_instance_0;
		function Companion_getInstance_0() {
			if (Companion_instance_0 == null) new Companion_0();
			return Companion_instance_0;
		}
		function Long(low, high) {
			Companion_getInstance_0();
			Number_0.call(this);
			this.c1_1 = low;
			this.d1_1 = high;
		}
		protoOf(Long).e1 = function(other) {
			return compare(this, other);
		};
		protoOf(Long).x = function(other) {
			return this.e1(other instanceof Long ? other : THROW_CCE());
		};
		protoOf(Long).toString = function() {
			return toStringImpl(this, 10);
		};
		protoOf(Long).equals = function(other) {
			var tmp;
			if (other instanceof Long) tmp = equalsLong(this, other);
			else tmp = false;
			return tmp;
		};
		protoOf(Long).valueOf = function() {
			return toNumber(this);
		};
		function implement(interfaces) {
			var maxSize = 1;
			var masks = [];
			var inductionVariable = 0;
			var last = interfaces.length;
			while (inductionVariable < last) {
				var i = interfaces[inductionVariable];
				inductionVariable = inductionVariable + 1 | 0;
				var currentSize = maxSize;
				var tmp0_elvis_lhs = i.prototype.$imask$;
				var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
				if (!(imask == null)) {
					masks.push(imask);
					currentSize = imask.length;
				}
				var iid = i.$metadata$.iid;
				var tmp;
				if (iid == null) tmp = null;
				else tmp = bitMaskWith(iid);
				var iidImask = tmp;
				if (!(iidImask == null)) {
					masks.push(iidImask);
					currentSize = Math.max(currentSize, iidImask.length);
				}
				if (currentSize > maxSize) maxSize = currentSize;
			}
			return compositeBitMask(maxSize, masks);
		}
		function bitMaskWith(activeBit) {
			var numberIndex = activeBit >> 5;
			var intArray = new Int32Array(numberIndex + 1 | 0);
			var numberWithSettledBit = 1 << (activeBit & 31);
			intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
			return intArray;
		}
		function compositeBitMask(capacity, masks) {
			var tmp = 0;
			var tmp_0 = new Int32Array(capacity);
			while (tmp < capacity) {
				var tmp_1 = tmp;
				var result = 0;
				var inductionVariable = 0;
				var last = masks.length;
				while (inductionVariable < last) {
					var mask = masks[inductionVariable];
					inductionVariable = inductionVariable + 1 | 0;
					if (tmp_1 < mask.length) result = result | mask[tmp_1];
				}
				tmp_0[tmp_1] = result;
				tmp = tmp + 1 | 0;
			}
			return tmp_0;
		}
		function isBitSet(_this__u8e3s4, possibleActiveBit) {
			var numberIndex = possibleActiveBit >> 5;
			if (numberIndex > _this__u8e3s4.length) return false;
			var numberWithSettledBit = 1 << (possibleActiveBit & 31);
			return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
		}
		function FunctionAdapter() {}
		function charArrayOf(arr) {
			var tmp0 = "CharArray";
			var array = new Uint16Array(arr);
			array.$type$ = tmp0;
			return array;
		}
		function get_ZERO() {
			_init_properties_boxedLong_kt__v24qrw();
			return ZERO;
		}
		var ZERO;
		function get_ONE() {
			_init_properties_boxedLong_kt__v24qrw();
			return ONE;
		}
		var ONE;
		function get_NEG_ONE() {
			_init_properties_boxedLong_kt__v24qrw();
			return NEG_ONE;
		}
		var NEG_ONE;
		function get_MAX_VALUE() {
			_init_properties_boxedLong_kt__v24qrw();
			return MAX_VALUE;
		}
		var MAX_VALUE;
		function get_MIN_VALUE() {
			_init_properties_boxedLong_kt__v24qrw();
			return MIN_VALUE;
		}
		var MIN_VALUE;
		function get_TWO_PWR_24_() {
			_init_properties_boxedLong_kt__v24qrw();
			return TWO_PWR_24_;
		}
		var TWO_PWR_24_;
		function compare(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			if (equalsLong(_this__u8e3s4, other)) return 0;
			var thisNeg = isNegative(_this__u8e3s4);
			var otherNeg = isNegative(other);
			return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
		}
		function add(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			var a48 = _this__u8e3s4.d1_1 >>> 16 | 0;
			var a32 = _this__u8e3s4.d1_1 & 65535;
			var a16 = _this__u8e3s4.c1_1 >>> 16 | 0;
			var a00 = _this__u8e3s4.c1_1 & 65535;
			var b48 = other.d1_1 >>> 16 | 0;
			var b32 = other.d1_1 & 65535;
			var b16 = other.c1_1 >>> 16 | 0;
			var b00 = other.c1_1 & 65535;
			var c48 = 0;
			var c32 = 0;
			var c16 = 0;
			var c00 = 0;
			c00 = c00 + (a00 + b00 | 0) | 0;
			c16 = c16 + (c00 >>> 16 | 0) | 0;
			c00 = c00 & 65535;
			c16 = c16 + (a16 + b16 | 0) | 0;
			c32 = c32 + (c16 >>> 16 | 0) | 0;
			c16 = c16 & 65535;
			c32 = c32 + (a32 + b32 | 0) | 0;
			c48 = c48 + (c32 >>> 16 | 0) | 0;
			c32 = c32 & 65535;
			c48 = c48 + (a48 + b48 | 0) | 0;
			c48 = c48 & 65535;
			return new Long(c16 << 16 | c00, c48 << 16 | c32);
		}
		function subtract(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return add(_this__u8e3s4, negate(other));
		}
		function multiply(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			if (isZero(_this__u8e3s4)) return get_ZERO();
			else if (isZero(other)) return get_ZERO();
			if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
			else if (equalsLong(other, get_MIN_VALUE())) return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
			if (isNegative(_this__u8e3s4)) {
				var tmp;
				if (isNegative(other)) tmp = multiply(negate(_this__u8e3s4), negate(other));
				else tmp = negate(multiply(negate(_this__u8e3s4), other));
				return tmp;
			} else if (isNegative(other)) return negate(multiply(_this__u8e3s4, negate(other)));
			if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
			var a48 = _this__u8e3s4.d1_1 >>> 16 | 0;
			var a32 = _this__u8e3s4.d1_1 & 65535;
			var a16 = _this__u8e3s4.c1_1 >>> 16 | 0;
			var a00 = _this__u8e3s4.c1_1 & 65535;
			var b48 = other.d1_1 >>> 16 | 0;
			var b32 = other.d1_1 & 65535;
			var b16 = other.c1_1 >>> 16 | 0;
			var b00 = other.c1_1 & 65535;
			var c48 = 0;
			var c32 = 0;
			var c16 = 0;
			var c00 = 0;
			c00 = c00 + imul(a00, b00) | 0;
			c16 = c16 + (c00 >>> 16 | 0) | 0;
			c00 = c00 & 65535;
			c16 = c16 + imul(a16, b00) | 0;
			c32 = c32 + (c16 >>> 16 | 0) | 0;
			c16 = c16 & 65535;
			c16 = c16 + imul(a00, b16) | 0;
			c32 = c32 + (c16 >>> 16 | 0) | 0;
			c16 = c16 & 65535;
			c32 = c32 + imul(a32, b00) | 0;
			c48 = c48 + (c32 >>> 16 | 0) | 0;
			c32 = c32 & 65535;
			c32 = c32 + imul(a16, b16) | 0;
			c48 = c48 + (c32 >>> 16 | 0) | 0;
			c32 = c32 & 65535;
			c32 = c32 + imul(a00, b32) | 0;
			c48 = c48 + (c32 >>> 16 | 0) | 0;
			c32 = c32 & 65535;
			c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
			c48 = c48 & 65535;
			return new Long(c16 << 16 | c00, c48 << 16 | c32);
		}
		function divide(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			if (isZero(other)) throw Exception_init_$Create$_0("division by zero");
			else if (isZero(_this__u8e3s4)) return get_ZERO();
			if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
				if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) return get_MIN_VALUE();
				else if (equalsLong(other, get_MIN_VALUE())) return get_ONE();
				else {
					var approx = shiftLeft(divide(shiftRight(_this__u8e3s4, 1), other), 1);
					if (equalsLong(approx, get_ZERO())) return isNegative(other) ? get_ONE() : get_NEG_ONE();
					else return add(approx, divide(subtract(_this__u8e3s4, multiply(other, approx)), other));
				}
			} else if (equalsLong(other, get_MIN_VALUE())) return get_ZERO();
			if (isNegative(_this__u8e3s4)) {
				var tmp;
				if (isNegative(other)) tmp = divide(negate(_this__u8e3s4), negate(other));
				else tmp = negate(divide(negate(_this__u8e3s4), other));
				return tmp;
			} else if (isNegative(other)) return negate(divide(_this__u8e3s4, negate(other)));
			var res = get_ZERO();
			var rem_0 = _this__u8e3s4;
			while (greaterThanOrEqual(rem_0, other)) {
				var approxDouble = toNumber(rem_0) / toNumber(other);
				var approx2 = Math.max(1, Math.floor(approxDouble));
				var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
				var delta = log2 <= 48 ? 1 : Math.pow(2, log2 - 48);
				var approxRes = fromNumber(approx2);
				var approxRem = multiply(approxRes, other);
				while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
					approx2 = approx2 - delta;
					approxRes = fromNumber(approx2);
					approxRem = multiply(approxRes, other);
				}
				if (isZero(approxRes)) approxRes = get_ONE();
				res = add(res, approxRes);
				rem_0 = subtract(rem_0, approxRem);
			}
			return res;
		}
		function shiftLeft(_this__u8e3s4, numBits) {
			_init_properties_boxedLong_kt__v24qrw();
			var numBits_0 = numBits & 63;
			if (numBits_0 === 0) return _this__u8e3s4;
			else if (numBits_0 < 32) return new Long(_this__u8e3s4.c1_1 << numBits_0, _this__u8e3s4.d1_1 << numBits_0 | (_this__u8e3s4.c1_1 >>> (32 - numBits_0 | 0) | 0));
			else return new Long(0, _this__u8e3s4.c1_1 << (numBits_0 - 32 | 0));
		}
		function shiftRight(_this__u8e3s4, numBits) {
			_init_properties_boxedLong_kt__v24qrw();
			var numBits_0 = numBits & 63;
			if (numBits_0 === 0) return _this__u8e3s4;
			else if (numBits_0 < 32) return new Long(_this__u8e3s4.c1_1 >>> numBits_0 | 0 | _this__u8e3s4.d1_1 << (32 - numBits_0 | 0), _this__u8e3s4.d1_1 >> numBits_0);
			else return new Long(_this__u8e3s4.d1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.d1_1 >= 0 ? 0 : -1);
		}
		function bitwiseXor(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return new Long(_this__u8e3s4.c1_1 ^ other.c1_1, _this__u8e3s4.d1_1 ^ other.d1_1);
		}
		function invert(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return new Long(~_this__u8e3s4.c1_1, ~_this__u8e3s4.d1_1);
		}
		function convertToInt(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.c1_1;
		}
		function toNumber(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.d1_1 * 4294967296 + getLowBitsUnsigned(_this__u8e3s4);
		}
		function toStringImpl(_this__u8e3s4, radix) {
			_init_properties_boxedLong_kt__v24qrw();
			if (isZero(_this__u8e3s4)) return "0";
			if (isNegative(_this__u8e3s4)) {
				if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
					var radixLong = fromInt(radix);
					var div = divide(_this__u8e3s4, radixLong);
					var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
					return toStringImpl(div, radix) + rem.toString(radix);
				} else return "-" + toStringImpl(negate(_this__u8e3s4), radix);
			}
			var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
			var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
			var rem_0 = _this__u8e3s4;
			var result = "";
			while (true) {
				var remDiv = divide(rem_0, radixToPower);
				var digits = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower))).toString(radix);
				rem_0 = remDiv;
				if (isZero(rem_0)) return digits + result;
				else {
					while (digits.length < digitsPerTime) digits = "0" + digits;
					result = digits + result;
				}
			}
		}
		function equalsLong(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.d1_1 === other.d1_1 && _this__u8e3s4.c1_1 === other.c1_1;
		}
		function fromInt(value) {
			_init_properties_boxedLong_kt__v24qrw();
			return new Long(value, value < 0 ? -1 : 0);
		}
		function isNegative(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.d1_1 < 0;
		}
		function isZero(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.d1_1 === 0 && _this__u8e3s4.c1_1 === 0;
		}
		function isOdd(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return (_this__u8e3s4.c1_1 & 1) === 1;
		}
		function negate(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return add(invert(_this__u8e3s4), new Long(1, 0));
		}
		function lessThan(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return compare(_this__u8e3s4, other) < 0;
		}
		function fromNumber(value) {
			_init_properties_boxedLong_kt__v24qrw();
			if (isNaN_0(value)) return get_ZERO();
			else if (value <= -0x8000000000000000) return get_MIN_VALUE();
			else if (value + 1 >= 0x8000000000000000) return get_MAX_VALUE();
			else if (value < 0) return negate(fromNumber(-value));
			else {
				var twoPwr32 = 4294967296;
				return new Long(value % twoPwr32 | 0, value / twoPwr32 | 0);
			}
		}
		function greaterThan(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return compare(_this__u8e3s4, other) > 0;
		}
		function greaterThanOrEqual(_this__u8e3s4, other) {
			_init_properties_boxedLong_kt__v24qrw();
			return compare(_this__u8e3s4, other) >= 0;
		}
		function getLowBitsUnsigned(_this__u8e3s4) {
			_init_properties_boxedLong_kt__v24qrw();
			return _this__u8e3s4.c1_1 >= 0 ? _this__u8e3s4.c1_1 : 4294967296 + _this__u8e3s4.c1_1;
		}
		var properties_initialized_boxedLong_kt_lfwt2;
		function _init_properties_boxedLong_kt__v24qrw() {
			if (!properties_initialized_boxedLong_kt_lfwt2) {
				properties_initialized_boxedLong_kt_lfwt2 = true;
				ZERO = fromInt(0);
				ONE = fromInt(1);
				NEG_ONE = fromInt(-1);
				MAX_VALUE = new Long(-1, 0x7fffffff);
				MIN_VALUE = new Long(0, -0x80000000);
				TWO_PWR_24_ = fromInt(16777216);
			}
		}
		function charSequenceGet(a, index) {
			var tmp;
			if (isString(a)) tmp = charCodeAt(a, index);
			else tmp = a.b(index);
			return tmp;
		}
		function isString(a) {
			return typeof a === "string";
		}
		function charCodeAt(_this__u8e3s4, index) {
			return _this__u8e3s4.charCodeAt(index);
		}
		function charSequenceLength(a) {
			var tmp;
			if (isString(a)) tmp = a.length;
			else tmp = a.a();
			return tmp;
		}
		function charSequenceSubSequence(a, startIndex, endIndex) {
			var tmp;
			if (isString(a)) tmp = substring(a, startIndex, endIndex);
			else tmp = a.c(startIndex, endIndex);
			return tmp;
		}
		function arrayToString(array) {
			return joinToString(array, ", ", "[", "]", VOID, VOID, arrayToString$lambda);
		}
		function arrayToString$lambda(it) {
			return toString_1(it);
		}
		function compareTo(a, b) {
			var tmp;
			switch (typeof a) {
				case "number":
					var tmp_0;
					if (typeof b === "number") tmp_0 = doubleCompareTo(a, b);
					else if (b instanceof Long) tmp_0 = doubleCompareTo(a, toNumber(b));
					else tmp_0 = primitiveCompareTo(a, b);
					tmp = tmp_0;
					break;
				case "string":
				case "boolean":
				case "bigint":
					tmp = primitiveCompareTo(a, b);
					break;
				default: tmp = compareToDoNotIntrinsicify(a, b);
			}
			return tmp;
		}
		function doubleCompareTo(a, b) {
			var tmp;
			if (a < b) tmp = -1;
			else if (a > b) tmp = 1;
			else if (a === b) {
				var tmp_0;
				if (a !== 0) tmp_0 = 0;
				else {
					var ia = 1 / a;
					var tmp_1;
					if (ia === 1 / b) tmp_1 = 0;
					else if (ia < 0) tmp_1 = -1;
					else tmp_1 = 1;
					tmp_0 = tmp_1;
				}
				tmp = tmp_0;
			} else if (a !== a) tmp = b !== b ? 0 : 1;
			else tmp = -1;
			return tmp;
		}
		function primitiveCompareTo(a, b) {
			return a < b ? -1 : a > b ? 1 : 0;
		}
		function compareToDoNotIntrinsicify(a, b) {
			return a.x(b);
		}
		function objectCreate(proto) {
			proto = proto === VOID ? null : proto;
			return Object.create(proto);
		}
		function defineProp(obj, name, getter, setter, enumerable) {
			return Object.defineProperty(obj, name, {
				configurable: true,
				get: getter,
				set: setter,
				enumerable
			});
		}
		function toString_1(o) {
			var tmp;
			if (o == null) tmp = "null";
			else if (isArrayish(o)) tmp = "[...]";
			else if (!(typeof o.toString === "function")) tmp = anyToString(o);
			else tmp = o.toString();
			return tmp;
		}
		function anyToString(o) {
			return Object.prototype.toString.call(o);
		}
		function equals(obj1, obj2) {
			if (obj1 == null) return obj2 == null;
			if (obj2 == null) return false;
			if (typeof obj1 === "object" && typeof obj1.equals === "function") return obj1.equals(obj2);
			if (obj1 !== obj1) return obj2 !== obj2;
			if (typeof obj1 === "number" && typeof obj2 === "number") {
				var tmp;
				if (obj1 === obj2) {
					var tmp_0;
					if (obj1 !== 0) tmp_0 = true;
					else tmp_0 = 1 / obj1 === 1 / obj2;
					tmp = tmp_0;
				} else tmp = false;
				return tmp;
			}
			return obj1 === obj2;
		}
		function captureStack(instance, constructorFunction) {
			if (Error.captureStackTrace != null) Error.captureStackTrace(instance, constructorFunction);
			else instance.stack = (/* @__PURE__ */ new Error()).stack;
		}
		function protoOf(constructor) {
			return constructor.prototype;
		}
		function defineMessage(message, cause) {
			var tmp;
			if (isUndefined(message)) {
				var tmp_0;
				if (isUndefined(cause)) tmp_0 = message;
				else {
					var tmp1_elvis_lhs = cause == null ? null : cause.toString();
					tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
				}
				tmp = tmp_0;
			} else tmp = message == null ? VOID : message;
			return tmp;
		}
		function isUndefined(value) {
			return value === VOID;
		}
		function extendThrowable(this_, message, cause) {
			defineFieldOnInstance(this_, "message", defineMessage(message, cause));
			defineFieldOnInstance(this_, "cause", cause);
			defineFieldOnInstance(this_, "name", Object.getPrototypeOf(this_).constructor.name);
		}
		function defineFieldOnInstance(this_, name, value) {
			Object.defineProperty(this_, name, {
				configurable: true,
				writable: true,
				value
			});
		}
		function noWhenBranchMatchedException() {
			throw NoWhenBranchMatchedException_init_$Create$();
		}
		function THROW_CCE() {
			throw ClassCastException_init_$Create$();
		}
		function THROW_IAE(msg) {
			throw IllegalArgumentException_init_$Create$_0(msg);
		}
		function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
			return {
				kind,
				simpleName: name,
				associatedObjectKey,
				associatedObjects,
				suspendArity,
				$kClass$: VOID,
				defaultConstructor,
				iid: kind === "interface" ? generateInterfaceId() : VOID
			};
		}
		function generateInterfaceId() {
			if (globalInterfaceId === VOID) globalInterfaceId = 0;
			globalInterfaceId = globalInterfaceId + 1 | 0;
			return globalInterfaceId;
		}
		var globalInterfaceId;
		function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
			initMetadataFor("class", ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
		}
		function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
			if (!(parent == null)) {
				ctor.prototype = Object.create(parent.prototype);
				ctor.prototype.constructor = ctor;
			}
			var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
			ctor.$metadata$ = metadata;
			if (!(interfaces == null)) {
				var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
				receiver.$imask$ = implement(interfaces);
			}
		}
		function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
			initMetadataFor("object", ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
		}
		function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
			initMetadataFor("interface", ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
		}
		function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
			initMetadataForObject(ctor, "Companion", VOID, parent, interfaces, suspendArity, VOID, VOID);
		}
		function numberRangeToNumber(start, endInclusive) {
			return new IntRange(start, endInclusive);
		}
		function isArrayish(o) {
			return isJsArray(o) || isView(o);
		}
		function isJsArray(obj) {
			return Array.isArray(obj);
		}
		function isInterface(obj, iface) {
			return isInterfaceImpl(obj, iface.$metadata$.iid);
		}
		function isInterfaceImpl(obj, iface) {
			var tmp0_elvis_lhs = obj.$imask$;
			var tmp;
			if (tmp0_elvis_lhs == null) return false;
			else tmp = tmp0_elvis_lhs;
			return isBitSet(tmp, iface);
		}
		function isCharSequence(value) {
			return typeof value === "string" || isInterface(value, CharSequence);
		}
		var VOID;
		function asList(_this__u8e3s4) {
			return new ArrayList(_this__u8e3s4);
		}
		function digitToIntImpl(_this__u8e3s4) {
			var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
			var index = binarySearchRange(Digit_getInstance().g1_1, ch);
			var diff = ch - Digit_getInstance().g1_1[index] | 0;
			return diff < 10 ? diff : -1;
		}
		function binarySearchRange(array, needle) {
			var bottom = 0;
			var top = array.length - 1 | 0;
			var middle = -1;
			var value = 0;
			while (bottom <= top) {
				middle = (bottom + top | 0) / 2 | 0;
				value = array[middle];
				if (needle > value) bottom = middle + 1 | 0;
				else if (needle === value) return middle;
				else top = middle - 1 | 0;
			}
			return middle - (needle < value ? 1 : 0) | 0;
		}
		function Digit() {
			Digit_instance = this;
			var tmp = this;
			tmp.g1_1 = new Int32Array([
				48,
				1632,
				1776,
				1984,
				2406,
				2534,
				2662,
				2790,
				2918,
				3046,
				3174,
				3302,
				3430,
				3558,
				3664,
				3792,
				3872,
				4160,
				4240,
				6112,
				6160,
				6470,
				6608,
				6784,
				6800,
				6992,
				7088,
				7232,
				7248,
				42528,
				43216,
				43264,
				43472,
				43504,
				43600,
				44016,
				65296
			]);
		}
		var Digit_instance;
		function Digit_getInstance() {
			if (Digit_instance == null) new Digit();
			return Digit_instance;
		}
		function Comparator() {}
		function isNaN_0(_this__u8e3s4) {
			return !(_this__u8e3s4 === _this__u8e3s4);
		}
		function Unit() {}
		protoOf(Unit).toString = function() {
			return "kotlin.Unit";
		};
		var Unit_instance;
		function collectionToArray(collection) {
			return collectionToArrayCommonImpl(collection);
		}
		function listOf(element) {
			return new ArrayList([element]);
		}
		function checkCountOverflow(count) {
			if (count < 0) throwCountOverflow();
			return count;
		}
		function checkIndexOverflow(index) {
			if (index < 0) throwIndexOverflow();
			return index;
		}
		function copyToArray(collection) {
			var tmp;
			if (collection.toArray !== void 0) tmp = collection.toArray();
			else tmp = collectionToArray(collection);
			return tmp;
		}
		function AbstractMutableCollection() {
			AbstractCollection.call(this);
		}
		protoOf(AbstractMutableCollection).n = function(elements) {
			this.h1();
			var modified = false;
			var _iterator__ex2g4s = elements.e();
			while (_iterator__ex2g4s.f()) {
				var element = _iterator__ex2g4s.g();
				if (this.o(element)) modified = true;
			}
			return modified;
		};
		protoOf(AbstractMutableCollection).toJSON = function() {
			return this.toArray();
		};
		protoOf(AbstractMutableCollection).h1 = function() {};
		function IteratorImpl($outer) {
			this.k1_1 = $outer;
			this.i1_1 = 0;
			this.j1_1 = -1;
		}
		protoOf(IteratorImpl).f = function() {
			return this.i1_1 < this.k1_1.j();
		};
		protoOf(IteratorImpl).g = function() {
			if (!this.f()) throw NoSuchElementException_init_$Create$();
			var tmp = this;
			var _unary__edvuaz = this.i1_1;
			this.i1_1 = _unary__edvuaz + 1 | 0;
			tmp.j1_1 = _unary__edvuaz;
			return this.k1_1.i(this.j1_1);
		};
		function ListIteratorImpl($outer, index) {
			this.o1_1 = $outer;
			IteratorImpl.call(this, $outer);
			Companion_instance_2.q1(index, this.o1_1.j());
			this.i1_1 = index;
		}
		protoOf(ListIteratorImpl).r1 = function() {
			return this.i1_1 > 0;
		};
		protoOf(ListIteratorImpl).s1 = function() {
			return this.i1_1;
		};
		protoOf(ListIteratorImpl).t1 = function() {
			if (!this.r1()) throw NoSuchElementException_init_$Create$();
			var tmp = this;
			this.i1_1 = this.i1_1 - 1 | 0;
			tmp.j1_1 = this.i1_1;
			return this.o1_1.i(this.j1_1);
		};
		function AbstractMutableList() {
			AbstractMutableCollection.call(this);
			this.u1_1 = 0;
		}
		protoOf(AbstractMutableList).o = function(element) {
			this.h1();
			this.v1(this.j(), element);
			return true;
		};
		protoOf(AbstractMutableList).e = function() {
			return new IteratorImpl(this);
		};
		protoOf(AbstractMutableList).s = function(element) {
			var tmp$ret$1;
			$l$block: {
				var iterator = this.t(this.j());
				while (iterator.r1()) if (equals(iterator.t1(), element)) {
					tmp$ret$1 = iterator.s1();
					break $l$block;
				}
				tmp$ret$1 = -1;
			}
			return tmp$ret$1;
		};
		protoOf(AbstractMutableList).t = function(index) {
			return new ListIteratorImpl(this, index);
		};
		protoOf(AbstractMutableList).equals = function(other) {
			if (other === this) return true;
			if (!(!(other == null) ? isInterface(other, KtList) : false)) return false;
			return Companion_instance_2.y1(this, other);
		};
		function Companion_1() {
			Companion_instance_1 = this;
			var tmp = this;
			var this_0 = ArrayList_init_$Create$_0(0);
			this_0.m_1 = true;
			tmp.z1_1 = this_0;
		}
		var Companion_instance_1;
		function Companion_getInstance_1() {
			if (Companion_instance_1 == null) new Companion_1();
			return Companion_instance_1;
		}
		function ArrayList_init_$Init$($this) {
			ArrayList.call($this, []);
			return $this;
		}
		function ArrayList_init_$Create$() {
			return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
		}
		function ArrayList_init_$Init$_0(initialCapacity, $this) {
			ArrayList.call($this, []);
			if (!(initialCapacity >= 0)) throw IllegalArgumentException_init_$Create$_0(toString_1("Negative initial capacity: " + initialCapacity));
			return $this;
		}
		function ArrayList_init_$Create$_0(initialCapacity) {
			return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
		}
		function ArrayList_init_$Init$_1(elements, $this) {
			var tmp$ret$0 = copyToArray(elements);
			ArrayList.call($this, tmp$ret$0);
			return $this;
		}
		function ArrayList_init_$Create$_1(elements) {
			return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
		}
		function increaseLength($this, amount) {
			var previous = $this.j();
			$this.l_1.length = $this.j() + amount | 0;
			return previous;
		}
		function rangeCheck($this, index) {
			Companion_instance_2.a2(index, $this.j());
			return index;
		}
		function insertionRangeCheck($this, index) {
			Companion_instance_2.q1(index, $this.j());
			return index;
		}
		function ArrayList(array) {
			Companion_getInstance_1();
			AbstractMutableList.call(this);
			this.l_1 = array;
			this.m_1 = false;
		}
		protoOf(ArrayList).j = function() {
			return this.l_1.length;
		};
		protoOf(ArrayList).i = function(index) {
			var tmp = this.l_1[rangeCheck(this, index)];
			return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
		};
		protoOf(ArrayList).x1 = function(index, element) {
			this.h1();
			rangeCheck(this, index);
			var this_0 = this.l_1[index];
			this.l_1[index] = element;
			var tmp = this_0;
			return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
		};
		protoOf(ArrayList).o = function(element) {
			this.h1();
			this.l_1.push(element);
			this.u1_1 = this.u1_1 + 1 | 0;
			return true;
		};
		protoOf(ArrayList).v1 = function(index, element) {
			this.h1();
			this.l_1.splice(insertionRangeCheck(this, index), 0, element);
			this.u1_1 = this.u1_1 + 1 | 0;
		};
		protoOf(ArrayList).n = function(elements) {
			this.h1();
			if (elements.h()) return false;
			var offset = increaseLength(this, elements.j());
			var index = 0;
			var _iterator__ex2g4s = elements.e();
			while (_iterator__ex2g4s.f()) {
				var item = _iterator__ex2g4s.g();
				var _unary__edvuaz = index;
				index = _unary__edvuaz + 1 | 0;
				var index_0 = checkIndexOverflow(_unary__edvuaz);
				this.l_1[offset + index_0 | 0] = item;
			}
			this.u1_1 = this.u1_1 + 1 | 0;
			return true;
		};
		protoOf(ArrayList).w1 = function(index) {
			this.h1();
			rangeCheck(this, index);
			this.u1_1 = this.u1_1 + 1 | 0;
			var tmp;
			if (index === get_lastIndex(this)) tmp = this.l_1.pop();
			else tmp = this.l_1.splice(index, 1)[0];
			return tmp;
		};
		protoOf(ArrayList).s = function(element) {
			return lastIndexOf(this.l_1, element);
		};
		protoOf(ArrayList).toString = function() {
			return arrayToString(this.l_1);
		};
		protoOf(ArrayList).b2 = function() {
			return [].slice.call(this.l_1);
		};
		protoOf(ArrayList).toArray = function() {
			return this.b2();
		};
		protoOf(ArrayList).h1 = function() {
			if (this.m_1) throw UnsupportedOperationException_init_$Create$();
		};
		function Exception_init_$Init$($this) {
			extendThrowable($this);
			Exception.call($this);
			return $this;
		}
		function Exception_init_$Create$() {
			var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
			captureStack(tmp, Exception_init_$Create$);
			return tmp;
		}
		function Exception_init_$Init$_0(message, $this) {
			extendThrowable($this, message);
			Exception.call($this);
			return $this;
		}
		function Exception_init_$Create$_0(message) {
			var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
			captureStack(tmp, Exception_init_$Create$_0);
			return tmp;
		}
		function Exception() {
			captureStack(this, Exception);
		}
		function IllegalArgumentException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			IllegalArgumentException.call($this);
			return $this;
		}
		function IllegalArgumentException_init_$Create$() {
			var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
			captureStack(tmp, IllegalArgumentException_init_$Create$);
			return tmp;
		}
		function IllegalArgumentException_init_$Init$_0(message, $this) {
			RuntimeException_init_$Init$_0(message, $this);
			IllegalArgumentException.call($this);
			return $this;
		}
		function IllegalArgumentException_init_$Create$_0(message) {
			var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
			captureStack(tmp, IllegalArgumentException_init_$Create$_0);
			return tmp;
		}
		function IllegalArgumentException() {
			captureStack(this, IllegalArgumentException);
		}
		function IllegalStateException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			IllegalStateException.call($this);
			return $this;
		}
		function IllegalStateException_init_$Create$() {
			var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
			captureStack(tmp, IllegalStateException_init_$Create$);
			return tmp;
		}
		function IllegalStateException() {
			captureStack(this, IllegalStateException);
		}
		function UnsupportedOperationException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			UnsupportedOperationException.call($this);
			return $this;
		}
		function UnsupportedOperationException_init_$Create$() {
			var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
			captureStack(tmp, UnsupportedOperationException_init_$Create$);
			return tmp;
		}
		function UnsupportedOperationException() {
			captureStack(this, UnsupportedOperationException);
		}
		function RuntimeException_init_$Init$($this) {
			Exception_init_$Init$($this);
			RuntimeException.call($this);
			return $this;
		}
		function RuntimeException_init_$Create$() {
			var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
			captureStack(tmp, RuntimeException_init_$Create$);
			return tmp;
		}
		function RuntimeException_init_$Init$_0(message, $this) {
			Exception_init_$Init$_0(message, $this);
			RuntimeException.call($this);
			return $this;
		}
		function RuntimeException() {
			captureStack(this, RuntimeException);
		}
		function NoSuchElementException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			NoSuchElementException.call($this);
			return $this;
		}
		function NoSuchElementException_init_$Create$() {
			var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
			captureStack(tmp, NoSuchElementException_init_$Create$);
			return tmp;
		}
		function NoSuchElementException_init_$Init$_0(message, $this) {
			RuntimeException_init_$Init$_0(message, $this);
			NoSuchElementException.call($this);
			return $this;
		}
		function NoSuchElementException_init_$Create$_0(message) {
			var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
			captureStack(tmp, NoSuchElementException_init_$Create$_0);
			return tmp;
		}
		function NoSuchElementException() {
			captureStack(this, NoSuchElementException);
		}
		function IndexOutOfBoundsException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			IndexOutOfBoundsException.call($this);
			return $this;
		}
		function IndexOutOfBoundsException_init_$Create$() {
			var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
			captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
			return tmp;
		}
		function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
			RuntimeException_init_$Init$_0(message, $this);
			IndexOutOfBoundsException.call($this);
			return $this;
		}
		function IndexOutOfBoundsException_init_$Create$_0(message) {
			var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
			captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
			return tmp;
		}
		function IndexOutOfBoundsException() {
			captureStack(this, IndexOutOfBoundsException);
		}
		function ArithmeticException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			ArithmeticException.call($this);
			return $this;
		}
		function ArithmeticException_init_$Create$() {
			var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
			captureStack(tmp, ArithmeticException_init_$Create$);
			return tmp;
		}
		function ArithmeticException_init_$Init$_0(message, $this) {
			RuntimeException_init_$Init$_0(message, $this);
			ArithmeticException.call($this);
			return $this;
		}
		function ArithmeticException_init_$Create$_0(message) {
			var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
			captureStack(tmp, ArithmeticException_init_$Create$_0);
			return tmp;
		}
		function ArithmeticException() {
			captureStack(this, ArithmeticException);
		}
		function NumberFormatException_init_$Init$($this) {
			IllegalArgumentException_init_$Init$($this);
			NumberFormatException.call($this);
			return $this;
		}
		function NumberFormatException_init_$Create$() {
			var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
			captureStack(tmp, NumberFormatException_init_$Create$);
			return tmp;
		}
		function NumberFormatException_init_$Init$_0(message, $this) {
			IllegalArgumentException_init_$Init$_0(message, $this);
			NumberFormatException.call($this);
			return $this;
		}
		function NumberFormatException_init_$Create$_0(message) {
			var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
			captureStack(tmp, NumberFormatException_init_$Create$_0);
			return tmp;
		}
		function NumberFormatException() {
			captureStack(this, NumberFormatException);
		}
		function NoWhenBranchMatchedException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			NoWhenBranchMatchedException.call($this);
			return $this;
		}
		function NoWhenBranchMatchedException_init_$Create$() {
			var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
			captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
			return tmp;
		}
		function NoWhenBranchMatchedException() {
			captureStack(this, NoWhenBranchMatchedException);
		}
		function ClassCastException_init_$Init$($this) {
			RuntimeException_init_$Init$($this);
			ClassCastException.call($this);
			return $this;
		}
		function ClassCastException_init_$Create$() {
			var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
			captureStack(tmp, ClassCastException_init_$Create$);
			return tmp;
		}
		function ClassCastException() {
			captureStack(this, ClassCastException);
		}
		function defaultPlatformRandom() {
			_init_properties_PlatformRandom_kt__6kjv62();
			return Random_1(Math.random() * Math.pow(2, 32) | 0);
		}
		var properties_initialized_PlatformRandom_kt_uibhw8;
		function _init_properties_PlatformRandom_kt__6kjv62() {
			if (!properties_initialized_PlatformRandom_kt_uibhw8) properties_initialized_PlatformRandom_kt_uibhw8 = true;
		}
		function StringBuilder_init_$Init$($this) {
			StringBuilder.call($this, "");
			return $this;
		}
		function StringBuilder_init_$Create$() {
			return StringBuilder_init_$Init$(objectCreate(protoOf(StringBuilder)));
		}
		function StringBuilder(content) {
			this.e2_1 = content;
		}
		protoOf(StringBuilder).a = function() {
			return this.e2_1.length;
		};
		protoOf(StringBuilder).b = function(index) {
			var this_0 = this.e2_1;
			var tmp;
			if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) tmp = charSequenceGet(this_0, index);
			else throw IndexOutOfBoundsException_init_$Create$_0("index: " + index + ", length: " + this.a() + "}");
			return tmp;
		};
		protoOf(StringBuilder).c = function(startIndex, endIndex) {
			return substring(this.e2_1, startIndex, endIndex);
		};
		protoOf(StringBuilder).f2 = function(value) {
			this.e2_1 = this.e2_1 + toString(value);
			return this;
		};
		protoOf(StringBuilder).d = function(value) {
			this.e2_1 = this.e2_1 + toString_0(value);
			return this;
		};
		protoOf(StringBuilder).g2 = function(value) {
			this.e2_1 = this.e2_1 + toString_0(value);
			return this;
		};
		protoOf(StringBuilder).h2 = function(value) {
			this.e2_1 = this.e2_1 + value;
			return this;
		};
		protoOf(StringBuilder).i2 = function(value) {
			return this.j2(value.toString());
		};
		protoOf(StringBuilder).j2 = function(value) {
			var tmp = this;
			tmp.e2_1 = this.e2_1 + (value == null ? "null" : value);
			return this;
		};
		protoOf(StringBuilder).toString = function() {
			return this.e2_1;
		};
		function uppercaseChar(_this__u8e3s4) {
			var uppercase = toString(_this__u8e3s4).toUpperCase();
			return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
		}
		function checkRadix(radix) {
			if (!(2 <= radix ? radix <= 36 : false)) throw IllegalArgumentException_init_$Create$_0("radix " + radix + " was not in valid range 2..36");
			return radix;
		}
		function toInt(_this__u8e3s4) {
			var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
			var tmp;
			if (tmp0_elvis_lhs == null) numberFormatError(_this__u8e3s4);
			else tmp = tmp0_elvis_lhs;
			return tmp;
		}
		function digitOf(char, radix) {
			var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
			return it >= radix ? -1 : it;
		}
		function substring(_this__u8e3s4, startIndex, endIndex) {
			_init_properties_stringJs_kt__bg7zye();
			return _this__u8e3s4.substring(startIndex, endIndex);
		}
		function compareTo_0(_this__u8e3s4, other, ignoreCase) {
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			_init_properties_stringJs_kt__bg7zye();
			if (ignoreCase) {
				var n1 = _this__u8e3s4.length;
				var n2 = other.length;
				var min = Math.min(n1, n2);
				if (min === 0) return n1 - n2 | 0;
				var inductionVariable = 0;
				if (inductionVariable < min) do {
					var index = inductionVariable;
					inductionVariable = inductionVariable + 1 | 0;
					var thisChar = charCodeAt(_this__u8e3s4, index);
					var otherChar = charCodeAt(other, index);
					if (!(thisChar === otherChar)) {
						thisChar = uppercaseChar(thisChar);
						otherChar = uppercaseChar(otherChar);
						if (!(thisChar === otherChar)) {
							thisChar = charCodeAt(toString(thisChar).toLowerCase(), 0);
							otherChar = charCodeAt(toString(otherChar).toLowerCase(), 0);
							if (!(thisChar === otherChar)) return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
						}
					}
				} while (inductionVariable < min);
				return n1 - n2 | 0;
			} else return compareTo(_this__u8e3s4, other);
		}
		function sam$kotlin_Comparator$0(function_0) {
			this.k2_1 = function_0;
		}
		protoOf(sam$kotlin_Comparator$0).l2 = function(a, b) {
			return this.k2_1(a, b);
		};
		protoOf(sam$kotlin_Comparator$0).compare = function(a, b) {
			return this.l2(a, b);
		};
		protoOf(sam$kotlin_Comparator$0).f1 = function() {
			return this.k2_1;
		};
		protoOf(sam$kotlin_Comparator$0).equals = function(other) {
			var tmp;
			if (!(other == null) ? isInterface(other, Comparator) : false) {
				var tmp_0;
				if (!(other == null) ? isInterface(other, FunctionAdapter) : false) tmp_0 = equals(this.f1(), other.f1());
				else tmp_0 = false;
				tmp = tmp_0;
			} else tmp = false;
			return tmp;
		};
		function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
			_init_properties_stringJs_kt__bg7zye();
			return compareTo_0(a, b, true);
		}
		var properties_initialized_stringJs_kt_nta8o4;
		function _init_properties_stringJs_kt__bg7zye() {
			if (!properties_initialized_stringJs_kt_nta8o4) {
				properties_initialized_stringJs_kt_nta8o4 = true;
				new sam$kotlin_Comparator$0(STRING_CASE_INSENSITIVE_ORDER$lambda);
			}
		}
		function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
		}
		function AbstractCollection$toString$lambda(this$0) {
			return function(it) {
				return it === this$0 ? "(this Collection)" : toString_0(it);
			};
		}
		function AbstractCollection() {}
		protoOf(AbstractCollection).h = function() {
			return this.j() === 0;
		};
		protoOf(AbstractCollection).toString = function() {
			return joinToString_0(this, ", ", "[", "]", VOID, VOID, AbstractCollection$toString$lambda(this));
		};
		protoOf(AbstractCollection).toArray = function() {
			return collectionToArray(this);
		};
		function IteratorImpl_0($outer) {
			this.n2_1 = $outer;
			this.m2_1 = 0;
		}
		protoOf(IteratorImpl_0).f = function() {
			return this.m2_1 < this.n2_1.j();
		};
		protoOf(IteratorImpl_0).g = function() {
			if (!this.f()) throw NoSuchElementException_init_$Create$();
			var _unary__edvuaz = this.m2_1;
			this.m2_1 = _unary__edvuaz + 1 | 0;
			return this.n2_1.i(_unary__edvuaz);
		};
		function ListIteratorImpl_0($outer, index) {
			this.q2_1 = $outer;
			IteratorImpl_0.call(this, $outer);
			Companion_instance_2.q1(index, this.q2_1.j());
			this.m2_1 = index;
		}
		protoOf(ListIteratorImpl_0).r1 = function() {
			return this.m2_1 > 0;
		};
		protoOf(ListIteratorImpl_0).s1 = function() {
			return this.m2_1;
		};
		protoOf(ListIteratorImpl_0).t1 = function() {
			if (!this.r1()) throw NoSuchElementException_init_$Create$();
			this.m2_1 = this.m2_1 - 1 | 0;
			return this.q2_1.i(this.m2_1);
		};
		function Companion_2() {
			this.p1_1 = 0x7ffffff7;
		}
		protoOf(Companion_2).a2 = function(index, size) {
			if (index < 0 || index >= size) throw IndexOutOfBoundsException_init_$Create$_0("index: " + index + ", size: " + size);
		};
		protoOf(Companion_2).q1 = function(index, size) {
			if (index < 0 || index > size) throw IndexOutOfBoundsException_init_$Create$_0("index: " + index + ", size: " + size);
		};
		protoOf(Companion_2).y1 = function(c, other) {
			if (!(c.j() === other.j())) return false;
			var otherIterator = other.e();
			var _iterator__ex2g4s = c.e();
			while (_iterator__ex2g4s.f()) if (!equals(_iterator__ex2g4s.g(), otherIterator.g())) return false;
			return true;
		};
		var Companion_instance_2;
		function AbstractList() {
			AbstractCollection.call(this);
		}
		protoOf(AbstractList).e = function() {
			return new IteratorImpl_0(this);
		};
		protoOf(AbstractList).s = function(element) {
			var tmp$ret$1;
			$l$block: {
				var iterator = this.t(this.j());
				while (iterator.r1()) if (equals(iterator.t1(), element)) {
					tmp$ret$1 = iterator.s1();
					break $l$block;
				}
				tmp$ret$1 = -1;
			}
			return tmp$ret$1;
		};
		protoOf(AbstractList).t = function(index) {
			return new ListIteratorImpl_0(this, index);
		};
		protoOf(AbstractList).equals = function(other) {
			if (other === this) return true;
			if (!(!(other == null) ? isInterface(other, KtList) : false)) return false;
			return Companion_instance_2.y1(this, other);
		};
		function collectionToArrayCommonImpl(collection) {
			if (collection.h()) return [];
			var size = collection.j();
			var destination = Array(size);
			var iterator = collection.e();
			var index = 0;
			while (iterator.f()) {
				var _unary__edvuaz = index;
				index = _unary__edvuaz + 1 | 0;
				destination[_unary__edvuaz] = iterator.g();
			}
			return destination;
		}
		function listOf_0(elements) {
			return elements.length > 0 ? asList(elements) : emptyList();
		}
		function emptyList() {
			return EmptyList_getInstance();
		}
		function get_lastIndex(_this__u8e3s4) {
			return _this__u8e3s4.j() - 1 | 0;
		}
		function EmptyList() {
			EmptyList_instance = this;
			this.r2_1 = new Long(-0x581f9fce, -0x66903830);
		}
		protoOf(EmptyList).equals = function(other) {
			var tmp;
			if (!(other == null) ? isInterface(other, KtList) : false) tmp = other.h();
			else tmp = false;
			return tmp;
		};
		protoOf(EmptyList).toString = function() {
			return "[]";
		};
		protoOf(EmptyList).j = function() {
			return 0;
		};
		protoOf(EmptyList).h = function() {
			return true;
		};
		protoOf(EmptyList).i = function(index) {
			throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + ".");
		};
		protoOf(EmptyList).s2 = function(element) {
			return -1;
		};
		protoOf(EmptyList).s = function(element) {
			return -1;
		};
		protoOf(EmptyList).e = function() {
			return EmptyIterator_instance;
		};
		protoOf(EmptyList).t = function(index) {
			if (!(index === 0)) throw IndexOutOfBoundsException_init_$Create$_0("Index: " + index);
			return EmptyIterator_instance;
		};
		var EmptyList_instance;
		function EmptyList_getInstance() {
			if (EmptyList_instance == null) new EmptyList();
			return EmptyList_instance;
		}
		function EmptyIterator() {}
		protoOf(EmptyIterator).f = function() {
			return false;
		};
		protoOf(EmptyIterator).r1 = function() {
			return false;
		};
		protoOf(EmptyIterator).s1 = function() {
			return 0;
		};
		protoOf(EmptyIterator).g = function() {
			throw NoSuchElementException_init_$Create$();
		};
		protoOf(EmptyIterator).t1 = function() {
			throw NoSuchElementException_init_$Create$();
		};
		var EmptyIterator_instance;
		function optimizeReadOnlyList(_this__u8e3s4) {
			switch (_this__u8e3s4.j()) {
				case 0: return emptyList();
				case 1: return listOf(_this__u8e3s4.i(0));
				default: return _this__u8e3s4;
			}
		}
		function throwCountOverflow() {
			throw ArithmeticException_init_$Create$_0("Count overflow has happened.");
		}
		function throwIndexOverflow() {
			throw ArithmeticException_init_$Create$_0("Index overflow has happened.");
		}
		function collectionSizeOrDefault(_this__u8e3s4, default_0) {
			var tmp;
			if (isInterface(_this__u8e3s4, Collection)) tmp = _this__u8e3s4.j();
			else tmp = default_0;
			return tmp;
		}
		function addAll(_this__u8e3s4, elements) {
			if (isInterface(elements, Collection)) return _this__u8e3s4.n(elements);
			else {
				var result = false;
				var _iterator__ex2g4s = elements.e();
				while (_iterator__ex2g4s.f()) {
					var item = _iterator__ex2g4s.g();
					if (_this__u8e3s4.o(item)) result = true;
				}
				return result;
			}
		}
		function IntIterator() {}
		protoOf(IntIterator).g = function() {
			return this.t2();
		};
		function enumEntries(entries) {
			return new EnumEntriesList(entries);
		}
		function EnumEntriesList(entries) {
			AbstractList.call(this);
			this.u2_1 = entries;
		}
		protoOf(EnumEntriesList).j = function() {
			return this.u2_1.length;
		};
		protoOf(EnumEntriesList).i = function(index) {
			Companion_instance_2.a2(index, this.u2_1.length);
			return this.u2_1[index];
		};
		protoOf(EnumEntriesList).v2 = function(element) {
			if (element === null) return -1;
			var ordinal = element.v_1;
			return getOrNull(this.u2_1, ordinal) === element ? ordinal : -1;
		};
		protoOf(EnumEntriesList).w2 = function(element) {
			return this.v2(element);
		};
		protoOf(EnumEntriesList).s = function(element) {
			if (!(element instanceof Enum)) return -1;
			return this.w2(element instanceof Enum ? element : THROW_CCE());
		};
		function getProgressionLastElement(start, end, step) {
			var tmp;
			if (step > 0) tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
			else if (step < 0) tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
			else throw IllegalArgumentException_init_$Create$_0("Step is zero.");
			return tmp;
		}
		function differenceModulo(a, b, c) {
			return mod(mod(a, c) - mod(b, c) | 0, c);
		}
		function mod(a, b) {
			var mod = a % b | 0;
			return mod >= 0 ? mod : mod + b | 0;
		}
		function Default() {
			Default_instance = this;
			Random.call(this);
			this.x2_1 = defaultPlatformRandom();
		}
		protoOf(Default).y2 = function(bitCount) {
			return this.x2_1.y2(bitCount);
		};
		protoOf(Default).t2 = function() {
			return this.x2_1.t2();
		};
		protoOf(Default).z2 = function(until) {
			return this.x2_1.z2(until);
		};
		protoOf(Default).a3 = function(from, until) {
			return this.x2_1.a3(from, until);
		};
		var Default_instance;
		function Default_getInstance() {
			if (Default_instance == null) new Default();
			return Default_instance;
		}
		function Random() {
			Default_getInstance();
		}
		protoOf(Random).t2 = function() {
			return this.y2(32);
		};
		protoOf(Random).z2 = function(until) {
			return this.a3(0, until);
		};
		protoOf(Random).a3 = function(from, until) {
			checkRangeBounds(from, until);
			var n = until - from | 0;
			if (n > 0 || n === -0x80000000) {
				var tmp;
				if ((n & (-n | 0)) === n) {
					var bitCount = fastLog2(n);
					tmp = this.y2(bitCount);
				} else {
					var v;
					do {
						var bits = this.t2() >>> 1 | 0;
						v = bits % n | 0;
					} while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
					tmp = v;
				}
				return from + tmp | 0;
			} else while (true) {
				var rnd_0 = this.t2();
				if (from <= rnd_0 ? rnd_0 < until : false) return rnd_0;
			}
		};
		function Random_0(seed) {
			return XorWowRandom_init_$Create$(convertToInt(seed), convertToInt(shiftRight(seed, 32)));
		}
		function checkRangeBounds(from, until) {
			if (!(until > from)) throw IllegalArgumentException_init_$Create$_0(toString_1(boundsErrorMessage(from, until)));
			return Unit_instance;
		}
		function fastLog2(value) {
			return 31 - clz32(value) | 0;
		}
		function boundsErrorMessage(from, until) {
			return "Random range is empty: [" + toString_1(from) + ", " + toString_1(until) + ").";
		}
		function Random_1(seed) {
			return XorWowRandom_init_$Create$(seed, seed >> 31);
		}
		function takeUpperBits(_this__u8e3s4, bitCount) {
			return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
		}
		function XorWowRandom_init_$Init$(seed1, seed2, $this) {
			XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
			return $this;
		}
		function XorWowRandom_init_$Create$(seed1, seed2) {
			return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
		}
		function checkInvariants($this) {
			if (!!(($this.b3_1 | $this.c3_1 | $this.d3_1 | $this.e3_1 | $this.f3_1) === 0)) throw IllegalArgumentException_init_$Create$_0(toString_1("Initial state must have at least one non-zero element."));
		}
		function Companion_3() {
			Companion_instance_3 = this;
			this.h3_1 = new Long(0, 0);
		}
		var Companion_instance_3;
		function Companion_getInstance_3() {
			if (Companion_instance_3 == null) new Companion_3();
			return Companion_instance_3;
		}
		function XorWowRandom(x, y, z, w, v, addend) {
			Companion_getInstance_3();
			Random.call(this);
			this.b3_1 = x;
			this.c3_1 = y;
			this.d3_1 = z;
			this.e3_1 = w;
			this.f3_1 = v;
			this.g3_1 = addend;
			checkInvariants(this);
			var inductionVariable = 0;
			if (inductionVariable < 64) do {
				inductionVariable = inductionVariable + 1 | 0;
				this.t2();
			} while (inductionVariable < 64);
		}
		protoOf(XorWowRandom).t2 = function() {
			var t = this.b3_1;
			t = t ^ (t >>> 2 | 0);
			this.b3_1 = this.c3_1;
			this.c3_1 = this.d3_1;
			this.d3_1 = this.e3_1;
			var v0 = this.f3_1;
			this.e3_1 = v0;
			t = t ^ t << 1 ^ v0 ^ v0 << 4;
			this.f3_1 = t;
			this.g3_1 = this.g3_1 + 362437 | 0;
			return t + this.g3_1 | 0;
		};
		protoOf(XorWowRandom).y2 = function(bitCount) {
			return takeUpperBits(this.t2(), bitCount);
		};
		function Companion_4() {
			Companion_instance_4 = this;
			this.p_1 = new IntRange(1, 0);
		}
		var Companion_instance_4;
		function Companion_getInstance_4() {
			if (Companion_instance_4 == null) new Companion_4();
			return Companion_instance_4;
		}
		function IntRange(start, endInclusive) {
			Companion_getInstance_4();
			IntProgression.call(this, start, endInclusive, 1);
		}
		protoOf(IntRange).l3 = function() {
			return this.m3_1;
		};
		protoOf(IntRange).p3 = function() {
			return this.n3_1;
		};
		protoOf(IntRange).h = function() {
			return this.m3_1 > this.n3_1;
		};
		protoOf(IntRange).equals = function(other) {
			var tmp;
			if (other instanceof IntRange) tmp = this.h() && other.h() || this.m3_1 === other.m3_1 && this.n3_1 === other.n3_1;
			else tmp = false;
			return tmp;
		};
		protoOf(IntRange).toString = function() {
			return "" + this.m3_1 + ".." + this.n3_1;
		};
		function IntProgressionIterator(first, last, step) {
			IntIterator.call(this);
			this.q3_1 = step;
			this.r3_1 = last;
			this.s3_1 = this.q3_1 > 0 ? first <= last : first >= last;
			this.t3_1 = this.s3_1 ? first : this.r3_1;
		}
		protoOf(IntProgressionIterator).f = function() {
			return this.s3_1;
		};
		protoOf(IntProgressionIterator).t2 = function() {
			var value = this.t3_1;
			if (value === this.r3_1) {
				if (!this.s3_1) throw NoSuchElementException_init_$Create$();
				this.s3_1 = false;
			} else this.t3_1 = this.t3_1 + this.q3_1 | 0;
			return value;
		};
		function Companion_5() {}
		protoOf(Companion_5).q = function(rangeStart, rangeEnd, step) {
			return new IntProgression(rangeStart, rangeEnd, step);
		};
		var Companion_instance_5;
		function IntProgression(start, endInclusive, step) {
			if (step === 0) throw IllegalArgumentException_init_$Create$_0("Step must be non-zero.");
			if (step === -0x80000000) throw IllegalArgumentException_init_$Create$_0("Step must be greater than Int.MIN_VALUE to avoid overflow on negation.");
			this.m3_1 = start;
			this.n3_1 = getProgressionLastElement(start, endInclusive, step);
			this.o3_1 = step;
		}
		protoOf(IntProgression).e = function() {
			return new IntProgressionIterator(this.m3_1, this.n3_1, this.o3_1);
		};
		protoOf(IntProgression).h = function() {
			return this.o3_1 > 0 ? this.m3_1 > this.n3_1 : this.m3_1 < this.n3_1;
		};
		protoOf(IntProgression).equals = function(other) {
			var tmp;
			if (other instanceof IntProgression) tmp = this.h() && other.h() || this.m3_1 === other.m3_1 && this.n3_1 === other.n3_1 && this.o3_1 === other.o3_1;
			else tmp = false;
			return tmp;
		};
		protoOf(IntProgression).toString = function() {
			return this.o3_1 > 0 ? "" + this.m3_1 + ".." + this.n3_1 + " step " + this.o3_1 : "" + this.m3_1 + " downTo " + this.n3_1 + " step " + (-this.o3_1 | 0);
		};
		function appendElement(_this__u8e3s4, element, transform) {
			if (!(transform == null)) _this__u8e3s4.d(transform(element));
			else if (element == null ? true : isCharSequence(element)) _this__u8e3s4.d(element);
			else if (element instanceof Char) _this__u8e3s4.f2(element.u3_1);
			else _this__u8e3s4.d(toString_1(element));
		}
		function equals_0(_this__u8e3s4, other, ignoreCase) {
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			if (_this__u8e3s4 === other) return true;
			if (!ignoreCase) return false;
			var thisUpper = uppercaseChar(_this__u8e3s4);
			var otherUpper = uppercaseChar(other);
			var tmp;
			if (thisUpper === otherUpper) tmp = true;
			else tmp = charCodeAt(toString(thisUpper).toLowerCase(), 0) === charCodeAt(toString(otherUpper).toLowerCase(), 0);
			return tmp;
		}
		function toIntOrNull(_this__u8e3s4) {
			return toIntOrNull_0(_this__u8e3s4, 10);
		}
		function toLongOrNull(_this__u8e3s4) {
			return toLongOrNull_0(_this__u8e3s4, 10);
		}
		function toIntOrNull_0(_this__u8e3s4, radix) {
			checkRadix(radix);
			var length = _this__u8e3s4.length;
			if (length === 0) return null;
			var start;
			var isNegative;
			var limit;
			var firstChar = charCodeAt(_this__u8e3s4, 0);
			if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
				if (length === 1) return null;
				start = 1;
				if (firstChar === _Char___init__impl__6a9atx(45)) {
					isNegative = true;
					limit = -0x80000000;
				} else if (firstChar === _Char___init__impl__6a9atx(43)) {
					isNegative = false;
					limit = -0x7fffffff;
				} else return null;
			} else {
				start = 0;
				isNegative = false;
				limit = -0x7fffffff;
			}
			var limitForMaxRadix = -59652323;
			var limitBeforeMul = limitForMaxRadix;
			var result = 0;
			var inductionVariable = start;
			if (inductionVariable < length) do {
				var i = inductionVariable;
				inductionVariable = inductionVariable + 1 | 0;
				var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
				if (digit < 0) return null;
				if (result < limitBeforeMul) {
					if (limitBeforeMul === limitForMaxRadix) {
						limitBeforeMul = limit / radix | 0;
						if (result < limitBeforeMul) return null;
					} else return null;
				}
				result = imul(result, radix);
				if (result < (limit + digit | 0)) return null;
				result = result - digit | 0;
			} while (inductionVariable < length);
			return isNegative ? result : -result | 0;
		}
		function toLongOrNull_0(_this__u8e3s4, radix) {
			checkRadix(radix);
			var length = _this__u8e3s4.length;
			if (length === 0) return null;
			var start;
			var isNegative;
			var limit;
			var firstChar = charCodeAt(_this__u8e3s4, 0);
			if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
				if (length === 1) return null;
				start = 1;
				if (firstChar === _Char___init__impl__6a9atx(45)) {
					isNegative = true;
					limit = new Long(0, -0x80000000);
				} else if (firstChar === _Char___init__impl__6a9atx(43)) {
					isNegative = false;
					limit = new Long(1, -0x80000000);
				} else return null;
			} else {
				start = 0;
				isNegative = false;
				limit = new Long(1, -0x80000000);
			}
			var limitForMaxRadix = divide(new Long(1, -0x80000000), fromInt(36));
			var limitBeforeMul = limitForMaxRadix;
			var result = new Long(0, 0);
			var inductionVariable = start;
			if (inductionVariable < length) do {
				var i = inductionVariable;
				inductionVariable = inductionVariable + 1 | 0;
				var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
				if (digit < 0) return null;
				if (compare(result, limitBeforeMul) < 0) {
					if (equalsLong(limitBeforeMul, limitForMaxRadix)) {
						limitBeforeMul = divide(limit, fromInt(radix));
						if (compare(result, limitBeforeMul) < 0) return null;
					} else return null;
				}
				result = multiply(result, fromInt(radix));
				if (compare(result, add(limit, fromInt(digit))) < 0) return null;
				result = subtract(result, fromInt(digit));
			} while (inductionVariable < length);
			return isNegative ? result : negate(result);
		}
		function numberFormatError(input) {
			throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
		}
		function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			limit = limit === VOID ? 0 : limit;
			if (delimiters.length === 1) return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
			var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
			var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
			var _iterator__ex2g4s = this_0.e();
			while (_iterator__ex2g4s.f()) {
				var tmp$ret$0 = substring_0(_this__u8e3s4, _iterator__ex2g4s.g());
				destination.o(tmp$ret$0);
			}
			return destination;
		}
		function toBooleanStrict(_this__u8e3s4) {
			var tmp;
			switch (_this__u8e3s4) {
				case "true":
					tmp = true;
					break;
				case "false":
					tmp = false;
					break;
				default: throw IllegalArgumentException_init_$Create$_0("The string doesn't represent a boolean value: " + _this__u8e3s4);
			}
			return tmp;
		}
		function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
			requireNonNegativeLimit(limit);
			var currentOffset = 0;
			var nextIndex = indexOf(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
			if (nextIndex === -1 || limit === 1) return listOf(toString_1(_this__u8e3s4));
			var isLimited = limit > 0;
			var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
			$l$loop: do {
				var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, currentOffset, nextIndex));
				result.o(tmp$ret$0);
				currentOffset = nextIndex + delimiter.length | 0;
				if (isLimited && result.j() === (limit - 1 | 0)) break $l$loop;
				nextIndex = indexOf(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
			} while (!(nextIndex === -1));
			var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, currentOffset, charSequenceLength(_this__u8e3s4)));
			result.o(tmp$ret$1);
			return result;
		}
		function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
			startIndex = startIndex === VOID ? 0 : startIndex;
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			limit = limit === VOID ? 0 : limit;
			requireNonNegativeLimit(limit);
			return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
		}
		function substring_0(_this__u8e3s4, range) {
			return toString_1(charSequenceSubSequence(_this__u8e3s4, range.l3(), range.p3() + 1 | 0));
		}
		function requireNonNegativeLimit(limit) {
			if (!(limit >= 0)) throw IllegalArgumentException_init_$Create$_0(toString_1("Limit must be non-negative, but was " + limit));
			return Unit_instance;
		}
		function indexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
			startIndex = startIndex === VOID ? 0 : startIndex;
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			var tmp;
			var tmp_0;
			if (ignoreCase) tmp_0 = true;
			else tmp_0 = !(typeof _this__u8e3s4 === "string");
			if (tmp_0) tmp = indexOf_0(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
			else tmp = _this__u8e3s4.indexOf(string, startIndex);
			return tmp;
		}
		function calcNext($this) {
			if ($this.x3_1 < 0) {
				$this.v3_1 = 0;
				$this.y3_1 = null;
			} else {
				var tmp;
				var tmp_0;
				if ($this.a4_1.d4_1 > 0) {
					$this.z3_1 = $this.z3_1 + 1 | 0;
					tmp_0 = $this.z3_1 >= $this.a4_1.d4_1;
				} else tmp_0 = false;
				if (tmp_0) tmp = true;
				else tmp = $this.x3_1 > charSequenceLength($this.a4_1.b4_1);
				if (tmp) {
					$this.y3_1 = numberRangeToNumber($this.w3_1, get_lastIndex_0($this.a4_1.b4_1));
					$this.x3_1 = -1;
				} else {
					var match = $this.a4_1.e4_1($this.a4_1.b4_1, $this.x3_1);
					if (match == null) {
						$this.y3_1 = numberRangeToNumber($this.w3_1, get_lastIndex_0($this.a4_1.b4_1));
						$this.x3_1 = -1;
					} else {
						var index = match.h4();
						var length = match.i4();
						$this.y3_1 = until($this.w3_1, index);
						$this.w3_1 = index + length | 0;
						$this.x3_1 = $this.w3_1 + (length === 0 ? 1 : 0) | 0;
					}
				}
				$this.v3_1 = 1;
			}
		}
		function DelimitedRangesSequence$iterator$1(this$0) {
			this.a4_1 = this$0;
			this.v3_1 = -1;
			this.w3_1 = coerceIn(this$0.c4_1, 0, charSequenceLength(this$0.b4_1));
			this.x3_1 = this.w3_1;
			this.y3_1 = null;
			this.z3_1 = 0;
		}
		protoOf(DelimitedRangesSequence$iterator$1).g = function() {
			if (this.v3_1 === -1) calcNext(this);
			if (this.v3_1 === 0) throw NoSuchElementException_init_$Create$();
			var tmp = this.y3_1;
			var result = tmp instanceof IntRange ? tmp : THROW_CCE();
			this.y3_1 = null;
			this.v3_1 = -1;
			return result;
		};
		protoOf(DelimitedRangesSequence$iterator$1).f = function() {
			if (this.v3_1 === -1) calcNext(this);
			return this.v3_1 === 1;
		};
		function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
			this.b4_1 = input;
			this.c4_1 = startIndex;
			this.d4_1 = limit;
			this.e4_1 = getNextMatch;
		}
		protoOf(DelimitedRangesSequence).e = function() {
			return new DelimitedRangesSequence$iterator$1(this);
		};
		function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
			startIndex = startIndex === VOID ? 0 : startIndex;
			ignoreCase = ignoreCase === VOID ? false : ignoreCase;
			var tmp;
			if (!ignoreCase && chars.length === 1) tmp = typeof _this__u8e3s4 === "string";
			else tmp = false;
			if (tmp) {
				var str = toString(single(chars));
				return _this__u8e3s4.indexOf(str, startIndex);
			}
			var inductionVariable = coerceAtLeast(startIndex, 0);
			var last = get_lastIndex_0(_this__u8e3s4);
			if (inductionVariable <= last) do {
				var index = inductionVariable;
				inductionVariable = inductionVariable + 1 | 0;
				var charAtIndex = charSequenceGet(_this__u8e3s4, index);
				var tmp$ret$4;
				$l$block: {
					var inductionVariable_0 = 0;
					var last_0 = chars.length;
					while (inductionVariable_0 < last_0) {
						var element = chars[inductionVariable_0];
						inductionVariable_0 = inductionVariable_0 + 1 | 0;
						if (equals_0(element, charAtIndex, ignoreCase)) {
							tmp$ret$4 = true;
							break $l$block;
						}
					}
					tmp$ret$4 = false;
				}
				if (tmp$ret$4) return index;
			} while (!(index === last));
			return -1;
		}
		function indexOf_0(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
			last = last === VOID ? false : last;
			var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_0(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
			var tmp;
			if (typeof _this__u8e3s4 === "string") tmp = typeof other === "string";
			else tmp = false;
			if (tmp) {
				var inductionVariable = indices.m3_1;
				var last_0 = indices.n3_1;
				var step = indices.o3_1;
				if (step > 0 && inductionVariable <= last_0 || step < 0 && last_0 <= inductionVariable) do {
					var index = inductionVariable;
					inductionVariable = inductionVariable + step | 0;
					if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase)) return index;
				} while (!(index === last_0));
			} else {
				var inductionVariable_0 = indices.m3_1;
				var last_1 = indices.n3_1;
				var step_0 = indices.o3_1;
				if (step_0 > 0 && inductionVariable_0 <= last_1 || step_0 < 0 && last_1 <= inductionVariable_0) do {
					var index_0 = inductionVariable_0;
					inductionVariable_0 = inductionVariable_0 + step_0 | 0;
					if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase)) return index_0;
				} while (!(index_0 === last_1));
			}
			return -1;
		}
		function get_lastIndex_0(_this__u8e3s4) {
			return charSequenceLength(_this__u8e3s4) - 1 | 0;
		}
		function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
			if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) return false;
			var inductionVariable = 0;
			if (inductionVariable < length) do {
				var index = inductionVariable;
				inductionVariable = inductionVariable + 1 | 0;
				if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase)) return false;
			} while (inductionVariable < length);
			return true;
		}
		function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
			return function($this$DelimitedRangesSequence, currentIndex) {
				var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
				return it < 0 ? null : to(it, 1);
			};
		}
		function _Result___init__impl__xyqfz8(value) {
			return value;
		}
		function _Result___get_value__impl__bjfvqg($this) {
			return $this;
		}
		function _Result___get_isFailure__impl__jpiriv($this) {
			return _Result___get_value__impl__bjfvqg($this) instanceof Failure;
		}
		function Companion_6() {}
		var Companion_instance_6;
		function Failure(exception) {
			this.j4_1 = exception;
		}
		protoOf(Failure).equals = function(other) {
			var tmp;
			if (other instanceof Failure) tmp = equals(this.j4_1, other.j4_1);
			else tmp = false;
			return tmp;
		};
		protoOf(Failure).toString = function() {
			return "Failure(" + this.j4_1.toString() + ")";
		};
		function createFailure(exception) {
			return new Failure(exception);
		}
		function Pair(first, second) {
			this.f4_1 = first;
			this.g4_1 = second;
		}
		protoOf(Pair).toString = function() {
			return "(" + toString_0(this.f4_1) + ", " + toString_0(this.g4_1) + ")";
		};
		protoOf(Pair).h4 = function() {
			return this.f4_1;
		};
		protoOf(Pair).i4 = function() {
			return this.g4_1;
		};
		protoOf(Pair).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof Pair)) return false;
			if (!equals(this.f4_1, other.f4_1)) return false;
			if (!equals(this.g4_1, other.g4_1)) return false;
			return true;
		};
		function to(_this__u8e3s4, that) {
			return new Pair(_this__u8e3s4, that);
		}
		new Companion();
		Unit_instance = new Unit();
		Companion_instance_2 = new Companion_2();
		EmptyIterator_instance = new EmptyIterator();
		Companion_instance_5 = new Companion_5();
		Companion_instance_6 = new Companion_6();
		_.$_$ = _.$_$ || {};
		_.$_$.a = VOID;
		_.$_$.b = ArrayList_init_$Create$_0;
		_.$_$.c = ArrayList_init_$Create$;
		_.$_$.d = StringBuilder_init_$Create$;
		_.$_$.e = IllegalArgumentException_init_$Create$_0;
		_.$_$.f = NoSuchElementException_init_$Create$;
		_.$_$.g = _Char___init__impl__6a9atx;
		_.$_$.h = Char__toInt_impl_vasixd;
		_.$_$.i = _Result___init__impl__xyqfz8;
		_.$_$.j = _Result___get_isFailure__impl__jpiriv;
		_.$_$.k = _Result___get_value__impl__bjfvqg;
		_.$_$.l = Companion_instance_6;
		_.$_$.m = Unit_instance;
		_.$_$.n = Collection;
		_.$_$.o = addAll;
		_.$_$.p = checkCountOverflow;
		_.$_$.q = checkIndexOverflow;
		_.$_$.r = collectionSizeOrDefault;
		_.$_$.s = dropLast;
		_.$_$.t = emptyList;
		_.$_$.u = joinToString_0;
		_.$_$.v = get_lastIndex;
		_.$_$.w = last;
		_.$_$.x = listOf;
		_.$_$.y = listOf_0;
		_.$_$.z = plus;
		_.$_$.a1 = toList;
		_.$_$.b1 = toMutableList;
		_.$_$.c1 = enumEntries;
		_.$_$.d1 = bitwiseXor;
		_.$_$.e1 = fromInt;
		_.$_$.f1 = multiply;
		_.$_$.g1 = charArrayOf;
		_.$_$.h1 = charCodeAt;
		_.$_$.i1 = charSequenceLength;
		_.$_$.j1 = compareTo;
		_.$_$.k1 = defineProp;
		_.$_$.l1 = equals;
		_.$_$.m1 = initMetadataForClass;
		_.$_$.n1 = initMetadataForCompanion;
		_.$_$.o1 = initMetadataForObject;
		_.$_$.p1 = isInterface;
		_.$_$.q1 = protoOf;
		_.$_$.r1 = toString_1;
		_.$_$.s1 = Random_0;
		_.$_$.t1 = coerceAtLeast;
		_.$_$.u1 = split;
		_.$_$.v1 = toBooleanStrict;
		_.$_$.w1 = toIntOrNull;
		_.$_$.x1 = toInt;
		_.$_$.y1 = toLongOrNull;
		_.$_$.z1 = Enum;
		_.$_$.a2 = Long;
		_.$_$.b2 = THROW_CCE;
		_.$_$.c2 = THROW_IAE;
		_.$_$.d2 = createFailure;
		_.$_$.e2 = noWhenBranchMatchedException;
		_.$_$.f2 = toString_0;
		_.$_$.g2 = to;
		return _;
	});
}));
// ../gdx/rules/build/dist/js/productionLibrary/first-game-rules.js
var require_first_game_rules = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var define;
	(function(factory) {
		if (typeof define === "function" && define.amd) define(["exports", "./kotlin-kotlin-stdlib.js"], factory);
		else if (typeof exports === "object") factory(module.exports, require_kotlin_kotlin_stdlib());
		else {
			if (typeof globalThis["kotlin-kotlin-stdlib"] === "undefined") throw new Error("Error loading module 'com.first.game:rules'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'com.first.game:rules'.");
			globalThis["com.first.game:rules"] = factory(typeof globalThis["com.first.game:rules"] === "undefined" ? {} : globalThis["com.first.game:rules"], globalThis["kotlin-kotlin-stdlib"]);
		}
	})(function(_, kotlin_kotlin) {
		"use strict";
		var protoOf = kotlin_kotlin.$_$.q1;
		var initMetadataForClass = kotlin_kotlin.$_$.m1;
		var VOID = kotlin_kotlin.$_$.a;
		var toString = kotlin_kotlin.$_$.r1;
		var equals = kotlin_kotlin.$_$.l1;
		var ArrayList_init_$Create$ = kotlin_kotlin.$_$.c;
		var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.b;
		var Unit_instance = kotlin_kotlin.$_$.m;
		var addAll = kotlin_kotlin.$_$.o;
		var emptyList = kotlin_kotlin.$_$.t;
		var collectionSizeOrDefault = kotlin_kotlin.$_$.r;
		var checkIndexOverflow = kotlin_kotlin.$_$.q;
		var to = kotlin_kotlin.$_$.g2;
		var noWhenBranchMatchedException = kotlin_kotlin.$_$.e2;
		var coerceAtLeast = kotlin_kotlin.$_$.t1;
		var Collection = kotlin_kotlin.$_$.n;
		var isInterface = kotlin_kotlin.$_$.p1;
		var last = kotlin_kotlin.$_$.w;
		var get_lastIndex = kotlin_kotlin.$_$.v;
		var dropLast = kotlin_kotlin.$_$.s;
		var plus = kotlin_kotlin.$_$.z;
		var listOf = kotlin_kotlin.$_$.y;
		var toMutableList = kotlin_kotlin.$_$.b1;
		var toList = kotlin_kotlin.$_$.a1;
		var initMetadataForCompanion = kotlin_kotlin.$_$.n1;
		var THROW_IAE = kotlin_kotlin.$_$.c2;
		var enumEntries = kotlin_kotlin.$_$.c1;
		var Enum = kotlin_kotlin.$_$.z1;
		var checkCountOverflow = kotlin_kotlin.$_$.p;
		var NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.f;
		var compareTo = kotlin_kotlin.$_$.j1;
		var toString_0 = kotlin_kotlin.$_$.f2;
		var Random = kotlin_kotlin.$_$.s1;
		var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.g;
		var charArrayOf = kotlin_kotlin.$_$.g1;
		var split = kotlin_kotlin.$_$.u1;
		var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.e;
		var toIntOrNull = kotlin_kotlin.$_$.w1;
		kotlin_kotlin.$_$.l;
		var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.i;
		var createFailure = kotlin_kotlin.$_$.d2;
		var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.k;
		var THROW_CCE = kotlin_kotlin.$_$.b2;
		var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.j;
		var initMetadataForObject = kotlin_kotlin.$_$.o1;
		var toInt = kotlin_kotlin.$_$.x1;
		var joinToString = kotlin_kotlin.$_$.u;
		var charSequenceLength = kotlin_kotlin.$_$.i1;
		var Long = kotlin_kotlin.$_$.a2;
		var listOf_0 = kotlin_kotlin.$_$.x;
		var toLongOrNull = kotlin_kotlin.$_$.y1;
		var charCodeAt = kotlin_kotlin.$_$.h1;
		var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.h;
		var fromInt = kotlin_kotlin.$_$.e1;
		var bitwiseXor = kotlin_kotlin.$_$.d1;
		var multiply = kotlin_kotlin.$_$.f1;
		var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.d;
		var toBooleanStrict = kotlin_kotlin.$_$.v1;
		var defineProp = kotlin_kotlin.$_$.k1;
		initMetadataForClass(PlayCard, "PlayCard");
		initMetadataForClass(ChooseOption, "ChooseOption");
		initMetadataForClass(GameStarted, "GameStarted");
		initMetadataForClass(CardDealt, "CardDealt");
		initMetadataForClass(TurnBegan, "TurnBegan");
		initMetadataForClass(CardDrawn, "CardDrawn");
		initMetadataForClass(HandOverflow, "HandOverflow");
		initMetadataForClass(TrapTriggered, "TrapTriggered");
		initMetadataForClass(TrapFizzled, "TrapFizzled");
		initMetadataForClass(TurnSkipped, "TurnSkipped");
		initMetadataForClass(CardPlayed, "CardPlayed");
		initMetadataForClass(CardForbidden, "CardForbidden");
		initMetadataForClass(ForbidSet, "ForbidSet");
		initMetadataForClass(ForbidBroken, "ForbidBroken");
		initMetadataForClass(CardRecovered, "CardRecovered");
		initMetadataForClass(CardStolen, "CardStolen");
		initMetadataForClass(TrapSet, "TrapSet");
		initMetadataForClass(EffectFizzled, "EffectFizzled");
		initMetadataForClass(ChoiceRequired, "ChoiceRequired");
		initMetadataForClass(TurnEnded, "TurnEnded");
		initMetadataForClass(GameEnded, "GameEnded");
		initMetadataForClass(EngineResult, "EngineResult");
		initMetadataForClass(GameEngine, "GameEngine");
		initMetadataForCompanion(Companion);
		initMetadataForClass(Letter, "Letter", VOID, Enum);
		initMetadataForClass(Side, "Side", VOID, Enum);
		initMetadataForClass(SideState, "SideState", SideState);
		initMetadataForClass(Traps, "Traps", Traps);
		initMetadataForClass(Phase, "Phase", VOID, Enum);
		initMetadataForClass(ChoiceKind, "ChoiceKind", VOID, Enum);
		initMetadataForClass(ChoiceOption, "ChoiceOption");
		initMetadataForClass(PendingChoice, "PendingChoice");
		initMetadataForClass(EndReason, "EndReason", VOID, Enum);
		initMetadataForClass(Outcome, "Outcome");
		initMetadataForClass(GameState, "GameState");
		initMetadataForClass(SeededRng, "SeededRng");
		initMetadataForObject(CommandCodec, "CommandCodec");
		initMetadataForObject(EventCodec, "EventCodec");
		initMetadataForClass(MatchError, "MatchError", VOID, Enum);
		initMetadataForCompanion(Companion_0);
		initMetadataForClass(MatchResult, "MatchResult");
		initMetadataForObject(MatchService, "MatchService");
		initMetadataForObject(Mirror, "Mirror");
		initMetadataForObject(Redact, "Redact");
		initMetadataForCompanion(Companion_1);
		initMetadataForClass(Seat, "Seat", VOID, Enum);
		initMetadataForObject(StateCodec, "StateCodec");
		initMetadataForObject(MatchFacade, "MatchFacade");
		initMetadataForClass(JsMatchResult, "JsMatchResult");
		function PlayCard(handIndex) {
			this.k4_1 = handIndex;
		}
		protoOf(PlayCard).toString = function() {
			return "PlayCard(handIndex=" + this.k4_1 + ")";
		};
		protoOf(PlayCard).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof PlayCard)) return false;
			if (!(this.k4_1 === other.k4_1)) return false;
			return true;
		};
		function ChooseOption(optionIndex) {
			this.l4_1 = optionIndex;
		}
		protoOf(ChooseOption).toString = function() {
			return "ChooseOption(optionIndex=" + this.l4_1 + ")";
		};
		protoOf(ChooseOption).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof ChooseOption)) return false;
			if (!(this.l4_1 === other.l4_1)) return false;
			return true;
		};
		function GameStarted(firstPlayer, youRoll, aiRoll) {
			this.m4_1 = firstPlayer;
			this.n4_1 = youRoll;
			this.o4_1 = aiRoll;
		}
		protoOf(GameStarted).p4 = function(firstPlayer, youRoll, aiRoll) {
			return new GameStarted(firstPlayer, youRoll, aiRoll);
		};
		protoOf(GameStarted).toString = function() {
			return "GameStarted(firstPlayer=" + this.m4_1.toString() + ", youRoll=" + this.n4_1 + ", aiRoll=" + this.o4_1 + ")";
		};
		protoOf(GameStarted).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof GameStarted)) return false;
			if (!this.m4_1.equals(other.m4_1)) return false;
			if (!(this.n4_1 === other.n4_1)) return false;
			if (!(this.o4_1 === other.o4_1)) return false;
			return true;
		};
		function CardDealt(side, letter) {
			this.q4_1 = side;
			this.r4_1 = letter;
		}
		protoOf(CardDealt).s4 = function(side, letter) {
			return new CardDealt(side, letter);
		};
		protoOf(CardDealt).t4 = function(side, letter, $super) {
			side = side === VOID ? this.q4_1 : side;
			letter = letter === VOID ? this.r4_1 : letter;
			return $super === VOID ? this.s4(side, letter) : $super.s4.call(this, side, letter);
		};
		protoOf(CardDealt).toString = function() {
			return "CardDealt(side=" + this.q4_1.toString() + ", letter=" + this.r4_1.toString() + ")";
		};
		protoOf(CardDealt).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardDealt)) return false;
			if (!this.q4_1.equals(other.q4_1)) return false;
			if (!this.r4_1.equals(other.r4_1)) return false;
			return true;
		};
		function TurnBegan(side, turnNumber) {
			this.u4_1 = side;
			this.v4_1 = turnNumber;
		}
		protoOf(TurnBegan).w4 = function(side, turnNumber) {
			return new TurnBegan(side, turnNumber);
		};
		protoOf(TurnBegan).x4 = function(side, turnNumber, $super) {
			side = side === VOID ? this.u4_1 : side;
			turnNumber = turnNumber === VOID ? this.v4_1 : turnNumber;
			return $super === VOID ? this.w4(side, turnNumber) : $super.w4.call(this, side, turnNumber);
		};
		protoOf(TurnBegan).toString = function() {
			return "TurnBegan(side=" + this.u4_1.toString() + ", turnNumber=" + this.v4_1 + ")";
		};
		protoOf(TurnBegan).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TurnBegan)) return false;
			if (!this.u4_1.equals(other.u4_1)) return false;
			if (!(this.v4_1 === other.v4_1)) return false;
			return true;
		};
		function CardDrawn(side, letter, deckLeft) {
			this.y4_1 = side;
			this.z4_1 = letter;
			this.a5_1 = deckLeft;
		}
		protoOf(CardDrawn).b5 = function(side, letter, deckLeft) {
			return new CardDrawn(side, letter, deckLeft);
		};
		protoOf(CardDrawn).c5 = function(side, letter, deckLeft, $super) {
			side = side === VOID ? this.y4_1 : side;
			letter = letter === VOID ? this.z4_1 : letter;
			deckLeft = deckLeft === VOID ? this.a5_1 : deckLeft;
			return $super === VOID ? this.b5(side, letter, deckLeft) : $super.b5.call(this, side, letter, deckLeft);
		};
		protoOf(CardDrawn).toString = function() {
			return "CardDrawn(side=" + this.y4_1.toString() + ", letter=" + this.z4_1.toString() + ", deckLeft=" + this.a5_1 + ")";
		};
		protoOf(CardDrawn).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardDrawn)) return false;
			if (!this.y4_1.equals(other.y4_1)) return false;
			if (!this.z4_1.equals(other.z4_1)) return false;
			if (!(this.a5_1 === other.a5_1)) return false;
			return true;
		};
		function HandOverflow(side, letter, handIndex) {
			this.d5_1 = side;
			this.e5_1 = letter;
			this.f5_1 = handIndex;
		}
		protoOf(HandOverflow).b5 = function(side, letter, handIndex) {
			return new HandOverflow(side, letter, handIndex);
		};
		protoOf(HandOverflow).g5 = function(side, letter, handIndex, $super) {
			side = side === VOID ? this.d5_1 : side;
			letter = letter === VOID ? this.e5_1 : letter;
			handIndex = handIndex === VOID ? this.f5_1 : handIndex;
			return $super === VOID ? this.b5(side, letter, handIndex) : $super.b5.call(this, side, letter, handIndex);
		};
		protoOf(HandOverflow).toString = function() {
			return "HandOverflow(side=" + this.d5_1.toString() + ", letter=" + this.e5_1.toString() + ", handIndex=" + this.f5_1 + ")";
		};
		protoOf(HandOverflow).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof HandOverflow)) return false;
			if (!this.d5_1.equals(other.d5_1)) return false;
			if (!this.e5_1.equals(other.e5_1)) return false;
			if (!(this.f5_1 === other.f5_1)) return false;
			return true;
		};
		function TrapTriggered(side, letter, handIndex, trapsLeft) {
			this.h5_1 = side;
			this.i5_1 = letter;
			this.j5_1 = handIndex;
			this.k5_1 = trapsLeft;
		}
		protoOf(TrapTriggered).l5 = function(side, letter, handIndex, trapsLeft) {
			return new TrapTriggered(side, letter, handIndex, trapsLeft);
		};
		protoOf(TrapTriggered).m5 = function(side, letter, handIndex, trapsLeft, $super) {
			side = side === VOID ? this.h5_1 : side;
			letter = letter === VOID ? this.i5_1 : letter;
			handIndex = handIndex === VOID ? this.j5_1 : handIndex;
			trapsLeft = trapsLeft === VOID ? this.k5_1 : trapsLeft;
			return $super === VOID ? this.l5(side, letter, handIndex, trapsLeft) : $super.l5.call(this, side, letter, handIndex, trapsLeft);
		};
		protoOf(TrapTriggered).toString = function() {
			return "TrapTriggered(side=" + this.h5_1.toString() + ", letter=" + this.i5_1.toString() + ", handIndex=" + this.j5_1 + ", trapsLeft=" + this.k5_1 + ")";
		};
		protoOf(TrapTriggered).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TrapTriggered)) return false;
			if (!this.h5_1.equals(other.h5_1)) return false;
			if (!this.i5_1.equals(other.i5_1)) return false;
			if (!(this.j5_1 === other.j5_1)) return false;
			if (!(this.k5_1 === other.k5_1)) return false;
			return true;
		};
		function TrapFizzled(side, trapsLeft) {
			this.n5_1 = side;
			this.o5_1 = trapsLeft;
		}
		protoOf(TrapFizzled).w4 = function(side, trapsLeft) {
			return new TrapFizzled(side, trapsLeft);
		};
		protoOf(TrapFizzled).p5 = function(side, trapsLeft, $super) {
			side = side === VOID ? this.n5_1 : side;
			trapsLeft = trapsLeft === VOID ? this.o5_1 : trapsLeft;
			return $super === VOID ? this.w4(side, trapsLeft) : $super.w4.call(this, side, trapsLeft);
		};
		protoOf(TrapFizzled).toString = function() {
			return "TrapFizzled(side=" + this.n5_1.toString() + ", trapsLeft=" + this.o5_1 + ")";
		};
		protoOf(TrapFizzled).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TrapFizzled)) return false;
			if (!this.n5_1.equals(other.n5_1)) return false;
			if (!(this.o5_1 === other.o5_1)) return false;
			return true;
		};
		function TurnSkipped(side) {
			this.q5_1 = side;
		}
		protoOf(TurnSkipped).r5 = function(side) {
			return new TurnSkipped(side);
		};
		protoOf(TurnSkipped).toString = function() {
			return "TurnSkipped(side=" + this.q5_1.toString() + ")";
		};
		protoOf(TurnSkipped).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TurnSkipped)) return false;
			if (!this.q5_1.equals(other.q5_1)) return false;
			return true;
		};
		function CardPlayed(side, letter, handIndex) {
			this.s5_1 = side;
			this.t5_1 = letter;
			this.u5_1 = handIndex;
		}
		protoOf(CardPlayed).b5 = function(side, letter, handIndex) {
			return new CardPlayed(side, letter, handIndex);
		};
		protoOf(CardPlayed).v5 = function(side, letter, handIndex, $super) {
			side = side === VOID ? this.s5_1 : side;
			letter = letter === VOID ? this.t5_1 : letter;
			handIndex = handIndex === VOID ? this.u5_1 : handIndex;
			return $super === VOID ? this.b5(side, letter, handIndex) : $super.b5.call(this, side, letter, handIndex);
		};
		protoOf(CardPlayed).toString = function() {
			return "CardPlayed(side=" + this.s5_1.toString() + ", letter=" + this.t5_1.toString() + ", handIndex=" + this.u5_1 + ")";
		};
		protoOf(CardPlayed).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardPlayed)) return false;
			if (!this.s5_1.equals(other.s5_1)) return false;
			if (!this.t5_1.equals(other.t5_1)) return false;
			if (!(this.u5_1 === other.u5_1)) return false;
			return true;
		};
		function CardForbidden(side, letter, handIndex) {
			this.w5_1 = side;
			this.x5_1 = letter;
			this.y5_1 = handIndex;
		}
		protoOf(CardForbidden).b5 = function(side, letter, handIndex) {
			return new CardForbidden(side, letter, handIndex);
		};
		protoOf(CardForbidden).z5 = function(side, letter, handIndex, $super) {
			side = side === VOID ? this.w5_1 : side;
			letter = letter === VOID ? this.x5_1 : letter;
			handIndex = handIndex === VOID ? this.y5_1 : handIndex;
			return $super === VOID ? this.b5(side, letter, handIndex) : $super.b5.call(this, side, letter, handIndex);
		};
		protoOf(CardForbidden).toString = function() {
			return "CardForbidden(side=" + this.w5_1.toString() + ", letter=" + this.x5_1.toString() + ", handIndex=" + this.y5_1 + ")";
		};
		protoOf(CardForbidden).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardForbidden)) return false;
			if (!this.w5_1.equals(other.w5_1)) return false;
			if (!this.x5_1.equals(other.x5_1)) return false;
			if (!(this.y5_1 === other.y5_1)) return false;
			return true;
		};
		function ForbidSet(by, letter) {
			this.a6_1 = by;
			this.b6_1 = letter;
		}
		protoOf(ForbidSet).s4 = function(by, letter) {
			return new ForbidSet(by, letter);
		};
		protoOf(ForbidSet).c6 = function(by, letter, $super) {
			by = by === VOID ? this.a6_1 : by;
			letter = letter === VOID ? this.b6_1 : letter;
			return $super === VOID ? this.s4(by, letter) : $super.s4.call(this, by, letter);
		};
		protoOf(ForbidSet).toString = function() {
			return "ForbidSet(by=" + this.a6_1.toString() + ", letter=" + this.b6_1.toString() + ")";
		};
		protoOf(ForbidSet).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof ForbidSet)) return false;
			if (!this.a6_1.equals(other.a6_1)) return false;
			if (!this.b6_1.equals(other.b6_1)) return false;
			return true;
		};
		function ForbidBroken(on, letter) {
			this.d6_1 = on;
			this.e6_1 = letter;
		}
		protoOf(ForbidBroken).s4 = function(on, letter) {
			return new ForbidBroken(on, letter);
		};
		protoOf(ForbidBroken).f6 = function(on, letter, $super) {
			on = on === VOID ? this.d6_1 : on;
			letter = letter === VOID ? this.e6_1 : letter;
			return $super === VOID ? this.s4(on, letter) : $super.s4.call(this, on, letter);
		};
		protoOf(ForbidBroken).toString = function() {
			return "ForbidBroken(on=" + this.d6_1.toString() + ", letter=" + this.e6_1.toString() + ")";
		};
		protoOf(ForbidBroken).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof ForbidBroken)) return false;
			if (!this.d6_1.equals(other.d6_1)) return false;
			if (!this.e6_1.equals(other.e6_1)) return false;
			return true;
		};
		function CardRecovered(side, letter) {
			this.g6_1 = side;
			this.h6_1 = letter;
		}
		protoOf(CardRecovered).s4 = function(side, letter) {
			return new CardRecovered(side, letter);
		};
		protoOf(CardRecovered).i6 = function(side, letter, $super) {
			side = side === VOID ? this.g6_1 : side;
			letter = letter === VOID ? this.h6_1 : letter;
			return $super === VOID ? this.s4(side, letter) : $super.s4.call(this, side, letter);
		};
		protoOf(CardRecovered).toString = function() {
			return "CardRecovered(side=" + this.g6_1.toString() + ", letter=" + this.h6_1.toString() + ")";
		};
		protoOf(CardRecovered).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardRecovered)) return false;
			if (!this.g6_1.equals(other.g6_1)) return false;
			if (!this.h6_1.equals(other.h6_1)) return false;
			return true;
		};
		function CardStolen(victim, letter, spaceIndex) {
			this.j6_1 = victim;
			this.k6_1 = letter;
			this.l6_1 = spaceIndex;
		}
		protoOf(CardStolen).b5 = function(victim, letter, spaceIndex) {
			return new CardStolen(victim, letter, spaceIndex);
		};
		protoOf(CardStolen).m6 = function(victim, letter, spaceIndex, $super) {
			victim = victim === VOID ? this.j6_1 : victim;
			letter = letter === VOID ? this.k6_1 : letter;
			spaceIndex = spaceIndex === VOID ? this.l6_1 : spaceIndex;
			return $super === VOID ? this.b5(victim, letter, spaceIndex) : $super.b5.call(this, victim, letter, spaceIndex);
		};
		protoOf(CardStolen).toString = function() {
			return "CardStolen(victim=" + this.j6_1.toString() + ", letter=" + this.k6_1.toString() + ", spaceIndex=" + this.l6_1 + ")";
		};
		protoOf(CardStolen).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof CardStolen)) return false;
			if (!this.j6_1.equals(other.j6_1)) return false;
			if (!this.k6_1.equals(other.k6_1)) return false;
			if (!(this.l6_1 === other.l6_1)) return false;
			return true;
		};
		function TrapSet(on, trapCount) {
			this.n6_1 = on;
			this.o6_1 = trapCount;
		}
		protoOf(TrapSet).w4 = function(on, trapCount) {
			return new TrapSet(on, trapCount);
		};
		protoOf(TrapSet).p6 = function(on, trapCount, $super) {
			on = on === VOID ? this.n6_1 : on;
			trapCount = trapCount === VOID ? this.o6_1 : trapCount;
			return $super === VOID ? this.w4(on, trapCount) : $super.w4.call(this, on, trapCount);
		};
		protoOf(TrapSet).toString = function() {
			return "TrapSet(on=" + this.n6_1.toString() + ", trapCount=" + this.o6_1 + ")";
		};
		protoOf(TrapSet).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TrapSet)) return false;
			if (!this.n6_1.equals(other.n6_1)) return false;
			if (!(this.o6_1 === other.o6_1)) return false;
			return true;
		};
		function EffectFizzled(side, letter) {
			this.q6_1 = side;
			this.r6_1 = letter;
		}
		protoOf(EffectFizzled).s4 = function(side, letter) {
			return new EffectFizzled(side, letter);
		};
		protoOf(EffectFizzled).s6 = function(side, letter, $super) {
			side = side === VOID ? this.q6_1 : side;
			letter = letter === VOID ? this.r6_1 : letter;
			return $super === VOID ? this.s4(side, letter) : $super.s4.call(this, side, letter);
		};
		protoOf(EffectFizzled).toString = function() {
			return "EffectFizzled(side=" + this.q6_1.toString() + ", letter=" + this.r6_1.toString() + ")";
		};
		protoOf(EffectFizzled).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof EffectFizzled)) return false;
			if (!this.q6_1.equals(other.q6_1)) return false;
			if (!this.r6_1.equals(other.r6_1)) return false;
			return true;
		};
		function ChoiceRequired(choice) {
			this.t6_1 = choice;
		}
		protoOf(ChoiceRequired).u6 = function(choice) {
			return new ChoiceRequired(choice);
		};
		protoOf(ChoiceRequired).toString = function() {
			return "ChoiceRequired(choice=" + this.t6_1.toString() + ")";
		};
		protoOf(ChoiceRequired).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof ChoiceRequired)) return false;
			if (!this.t6_1.equals(other.t6_1)) return false;
			return true;
		};
		function TurnEnded(side) {
			this.v6_1 = side;
		}
		protoOf(TurnEnded).r5 = function(side) {
			return new TurnEnded(side);
		};
		protoOf(TurnEnded).toString = function() {
			return "TurnEnded(side=" + this.v6_1.toString() + ")";
		};
		protoOf(TurnEnded).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof TurnEnded)) return false;
			if (!this.v6_1.equals(other.v6_1)) return false;
			return true;
		};
		function GameEnded(outcome) {
			this.w6_1 = outcome;
		}
		protoOf(GameEnded).x6 = function(outcome) {
			return new GameEnded(outcome);
		};
		protoOf(GameEnded).toString = function() {
			return "GameEnded(outcome=" + this.w6_1.toString() + ")";
		};
		protoOf(GameEnded).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof GameEnded)) return false;
			if (!this.w6_1.equals(other.w6_1)) return false;
			return true;
		};
		function EngineResult(state, events) {
			this.y6_1 = state;
			this.z6_1 = events;
		}
		protoOf(EngineResult).toString = function() {
			return "EngineResult(state=" + this.y6_1.toString() + ", events=" + toString(this.z6_1) + ")";
		};
		protoOf(EngineResult).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof EngineResult)) return false;
			if (!this.y6_1.equals(other.y6_1)) return false;
			if (!equals(this.z6_1, other.z6_1)) return false;
			return true;
		};
		function buildDeck($this) {
			var tmp0 = Companion_getInstance().a7_1;
			var destination = ArrayList_init_$Create$();
			var _iterator__ex2g4s = tmp0.e();
			while (_iterator__ex2g4s.f()) {
				var element = _iterator__ex2g4s.g();
				var list = ArrayList_init_$Create$_0(10);
				var inductionVariable = 0;
				if (inductionVariable < 10) do {
					inductionVariable = inductionVariable + 1 | 0;
					list.o(element);
				} while (inductionVariable < 10);
				addAll(destination, list);
			}
			return destination;
		}
		function playCard($this, state, handIndex) {
			if (!state.h7_1.equals(Phase_AWAITING_PLAY_getInstance())) return new EngineResult(state, emptyList());
			var side = state.d7_1;
			var hand = state.p7(side).m7_1;
			if (!(0 <= handIndex ? handIndex <= (hand.j() - 1 | 0) : false)) return new EngineResult(state, emptyList());
			var events = ArrayList_init_$Create$();
			var letter = hand.i(handIndex);
			var next = state.q7(side, GameEngine$playCard$lambda(handIndex));
			if (equals(next.g7_1.x7(side), letter)) {
				next = next.q7(side, GameEngine$playCard$lambda_0(letter)).w7(VOID, VOID, VOID, VOID, VOID, next.g7_1.v7(side, null));
				var element = new CardForbidden(side, letter, handIndex);
				events.o(element);
				return new EngineResult(finishTurn($this, next, side, events), events);
			}
			next = next.q7(side, GameEngine$playCard$lambda_1(letter));
			var element_0 = new CardPlayed(side, letter, handIndex);
			events.o(element_0);
			var tmp0_safe_receiver = checkWin($this, next, side);
			if (tmp0_safe_receiver == null);
			else return new EngineResult(endGame($this, next, side, tmp0_safe_receiver, events), events);
			next = resolveEffect($this, next, side, letter, events);
			if (next.y7() || next.h7_1.equals(Phase_AWAITING_CHOICE_getInstance())) return new EngineResult(next, events);
			return new EngineResult(finishTurn($this, next, side, events), events);
		}
		function resolveEffect($this, state, side, letter, events) {
			var tmp;
			switch (letter.v_1) {
				case 0:
					var tmp_0 = ChoiceKind_FORBID_LETTER_getInstance();
					var this_0 = Companion_getInstance().a7_1;
					var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
					var index = 0;
					var _iterator__ex2g4s = this_0.e();
					while (_iterator__ex2g4s.f()) {
						var item = _iterator__ex2g4s.g();
						var _unary__edvuaz = index;
						index = _unary__edvuaz + 1 | 0;
						var tmp$ret$0 = new ChoiceOption(checkIndexOverflow(_unary__edvuaz), item);
						destination.o(tmp$ret$0);
					}
					tmp = requireChoice($this, state, side, tmp_0, destination, events);
					break;
				case 1:
					tmp = draw($this, state, side, events);
					break;
				case 2:
					var discard = state.p7(side).o7_1;
					var tmp_1;
					if (discard.h()) {
						var element = new EffectFizzled(side, letter);
						events.o(element);
						tmp_1 = state;
					} else {
						var this_1 = Companion_getInstance().a7_1;
						var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
						var _iterator__ex2g4s_0 = this_1.e();
						while (_iterator__ex2g4s_0.f()) {
							var item_0 = _iterator__ex2g4s_0.g();
							var tmp$ret$4 = to(item_0, discard.s(item_0));
							destination_0.o(tmp$ret$4);
						}
						var destination_1 = ArrayList_init_$Create$();
						var _iterator__ex2g4s_1 = destination_0.e();
						while (_iterator__ex2g4s_1.f()) {
							var element_0 = _iterator__ex2g4s_1.g();
							if (element_0.i4() >= 0) destination_1.o(element_0);
						}
						var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
						var _iterator__ex2g4s_2 = destination_1.e();
						while (_iterator__ex2g4s_2.f()) {
							var item_1 = _iterator__ex2g4s_2.g();
							var l = item_1.h4();
							var tmp$ret$10 = new ChoiceOption(item_1.i4(), l);
							destination_2.o(tmp$ret$10);
						}
						var options = destination_2;
						tmp_1 = requireChoice($this, state, side, ChoiceKind_RECOVER_LETTER_getInstance(), options, events);
					}
					tmp = tmp_1;
					break;
				case 3:
					var victimSpace = state.p7(side.b8()).n7_1;
					var tmp_2;
					if (victimSpace.h()) {
						var element_1 = new EffectFizzled(side, letter);
						events.o(element_1);
						tmp_2 = state;
					} else {
						var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(victimSpace, 10));
						var index_3 = 0;
						var _iterator__ex2g4s_3 = victimSpace.e();
						while (_iterator__ex2g4s_3.f()) {
							var item_2 = _iterator__ex2g4s_3.g();
							var _unary__edvuaz_0 = index_3;
							index_3 = _unary__edvuaz_0 + 1 | 0;
							var tmp$ret$14 = new ChoiceOption(checkIndexOverflow(_unary__edvuaz_0), item_2);
							destination_3.o(tmp$ret$14);
						}
						var options_0 = destination_3;
						tmp_2 = requireChoice($this, state, side, ChoiceKind_STEAL_TARGET_getInstance(), options_0, events);
					}
					tmp = tmp_2;
					break;
				case 4:
					var count = state.g7_1.c8(side.b8()) + 1 | 0;
					var element_2 = new TrapSet(side.b8(), count);
					events.o(element_2);
					tmp = state.w7(VOID, VOID, VOID, VOID, VOID, state.g7_1.d8(side.b8(), count));
					break;
				default: noWhenBranchMatchedException();
			}
			return tmp;
		}
		function requireChoice($this, state, side, kind, options, events) {
			var choice = new PendingChoice(side, kind, options);
			var element = new ChoiceRequired(choice);
			events.o(element);
			return state.w7(VOID, VOID, VOID, VOID, VOID, VOID, Phase_AWAITING_CHOICE_getInstance(), choice);
		}
		function chooseOption($this, state, optionIndex) {
			var tmp0_elvis_lhs = state.i7_1;
			var tmp;
			if (tmp0_elvis_lhs == null) return new EngineResult(state, emptyList());
			else tmp = tmp0_elvis_lhs;
			var pending = tmp;
			if (!state.h7_1.equals(Phase_AWAITING_CHOICE_getInstance())) return new EngineResult(state, emptyList());
			if (!(0 <= optionIndex ? optionIndex <= (pending.g8_1.j() - 1 | 0) : false)) return new EngineResult(state, emptyList());
			var events = ArrayList_init_$Create$();
			var option = pending.g8_1.i(optionIndex);
			var side = pending.e8_1;
			var next = state.w7(VOID, VOID, VOID, VOID, VOID, VOID, Phase_AWAITING_PLAY_getInstance(), null);
			switch (pending.f8_1.v_1) {
				case 0:
					next = next.w7(VOID, VOID, VOID, VOID, VOID, next.g7_1.v7(side.b8(), option.i8_1));
					var element = new ForbidSet(side, option.i8_1);
					events.o(element);
					break;
				case 1:
					next = next.q7(side, GameEngine$chooseOption$lambda(option));
					var element_0 = new CardRecovered(side, option.i8_1);
					events.o(element_0);
					next = enforceHandLimit($this, next, side, events);
					break;
				case 2:
					var victim = side.b8();
					next = next.q7(victim, GameEngine$chooseOption$lambda_0(option));
					var element_1 = new CardStolen(victim, option.i8_1, option.h8_1);
					events.o(element_1);
					next = breakForbidWithoutCard($this, next, victim, events);
					break;
				case 3:
					next = next.q7(side, GameEngine$chooseOption$lambda_1(option));
					var left = coerceAtLeast(next.g7_1.c8(side) - 1 | 0, 0);
					next = next.w7(VOID, VOID, VOID, VOID, VOID, next.g7_1.d8(side, left));
					var element_2 = new TrapTriggered(side, option.i8_1, option.h8_1, left);
					events.o(element_2);
					return new EngineResult(continueAfterTrap($this, next, side, events), events);
				default: noWhenBranchMatchedException();
			}
			return new EngineResult(finishTurn($this, next, side, events), events);
		}
		function breakForbidWithoutCard($this, state, caster, events) {
			var tmp0 = state.p7(caster).n7_1;
			var tmp$ret$0;
			$l$block_0: {
				var tmp;
				if (isInterface(tmp0, Collection)) tmp = tmp0.h();
				else tmp = false;
				if (tmp) {
					tmp$ret$0 = false;
					break $l$block_0;
				}
				var _iterator__ex2g4s = tmp0.e();
				while (_iterator__ex2g4s.f()) if (_iterator__ex2g4s.g().equals(Letter_F_getInstance())) {
					tmp$ret$0 = true;
					break $l$block_0;
				}
				tmp$ret$0 = false;
			}
			if (tmp$ret$0) return state;
			var victim = caster.b8();
			var tmp0_elvis_lhs = state.g7_1.x7(victim);
			var tmp_0;
			if (tmp0_elvis_lhs == null) return state;
			else tmp_0 = tmp0_elvis_lhs;
			var element_0 = new ForbidBroken(victim, tmp_0);
			events.o(element_0);
			return state.w7(VOID, VOID, VOID, VOID, VOID, state.g7_1.v7(victim, null));
		}
		function beginTurn($this, state, side, events) {
			var tmp0_turnNumber = state.k7_1 + 1 | 0;
			var tmp1_phase = Phase_AWAITING_PLAY_getInstance();
			var next = state.w7(VOID, VOID, side, VOID, VOID, VOID, tmp1_phase, null, VOID, tmp0_turnNumber);
			var element = new TurnBegan(side, next.k7_1);
			events.o(element);
			if (!(!next.f7_1 && side.equals(next.e7_1))) {
				next = draw($this, next, side, events);
				if (next.y7()) return next;
			}
			next = next.w7(VOID, VOID, VOID, VOID, true);
			var traps = next.g7_1.c8(side);
			if (traps > 0) {
				var hand = next.p7(side).m7_1;
				if (hand.h()) {
					var left = traps - 1 | 0;
					next = next.w7(VOID, VOID, VOID, VOID, VOID, next.g7_1.d8(side, left));
					var element_0 = new TrapFizzled(side, left);
					events.o(element_0);
				} else {
					var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(hand, 10));
					var index = 0;
					var _iterator__ex2g4s = hand.e();
					while (_iterator__ex2g4s.f()) {
						var item = _iterator__ex2g4s.g();
						var _unary__edvuaz = index;
						index = _unary__edvuaz + 1 | 0;
						var tmp$ret$2 = new ChoiceOption(checkIndexOverflow(_unary__edvuaz), item);
						destination.o(tmp$ret$2);
					}
					var options = destination;
					return requireChoice($this, next, side, ChoiceKind_TRAP_DISCARD_getInstance(), options, events);
				}
			}
			return continueAfterTrap($this, next, side, events);
		}
		function continueAfterTrap($this, state, side, events) {
			if (state.y7()) return state;
			if (state.p7(side).m7_1.h()) {
				var element = new TurnSkipped(side);
				events.o(element);
				var element_0 = new TurnEnded(side);
				events.o(element_0);
				return beginTurn($this, state, side.b8(), events);
			}
			return state.w7(VOID, VOID, VOID, VOID, VOID, VOID, Phase_AWAITING_PLAY_getInstance(), null);
		}
		function finishTurn($this, state, side, events) {
			if (state.y7()) return state;
			var tmp0_safe_receiver = checkWin($this, state, side);
			if (tmp0_safe_receiver == null);
			else return endGame($this, state, side, tmp0_safe_receiver, events);
			var element = new TurnEnded(side);
			events.o(element);
			return beginTurn($this, state, side.b8(), events);
		}
		function draw($this, state, side, events) {
			var deck = state.p7(side).l7_1;
			if (deck.h()) return endGame($this, state, side.b8(), EndReason_DECK_OUT_getInstance(), events);
			var letter = last(deck);
			var next = state.q7(side, GameEngine$draw$lambda(letter));
			var element = new CardDrawn(side, letter, next.p7(side).l7_1.j());
			events.o(element);
			next = enforceHandLimit($this, next, side, events);
			return next;
		}
		function enforceHandLimit($this, state, side, events) {
			var next = state;
			while (next.p7(side).m7_1.j() > 7) {
				var overflowIndex = get_lastIndex(next.p7(side).m7_1);
				var overflow = next.p7(side).m7_1.i(overflowIndex);
				next = next.q7(side, GameEngine$enforceHandLimit$lambda(overflow));
				var element = new HandOverflow(side, overflow, overflowIndex);
				events.o(element);
			}
			return next;
		}
		function checkWin($this, state, side) {
			var space = state.p7(side);
			return space.k8() === Companion_getInstance().a7_1.j() ? EndReason_FIRST_SET_getInstance() : space.j8() >= 5 ? EndReason_FIVE_OF_A_KIND_getInstance() : null;
		}
		function endGame($this, state, winner, reason, events) {
			var outcome = new Outcome(winner, reason);
			var element = new GameEnded(outcome);
			events.o(element);
			return state.w7(VOID, VOID, VOID, VOID, VOID, VOID, Phase_GAME_OVER_getInstance(), null, outcome);
		}
		function GameEngine$startGame$lambda($letter) {
			return function(it) {
				return it.l8(dropLast(it.l7_1, 1), plus(it.m7_1, $letter));
			};
		}
		function GameEngine$playCard$lambda($handIndex) {
			return function(it) {
				return it.l8(VOID, removeAt(it.m7_1, $handIndex));
			};
		}
		function GameEngine$playCard$lambda_0($letter) {
			return function(it) {
				return it.l8(VOID, VOID, VOID, plus(it.o7_1, $letter));
			};
		}
		function GameEngine$playCard$lambda_1($letter) {
			return function(it) {
				return it.l8(VOID, VOID, plus(it.n7_1, $letter));
			};
		}
		function GameEngine$chooseOption$lambda($option) {
			return function(it) {
				var tmp0_discard = removeAt(it.o7_1, $option.h8_1);
				var tmp1_hand = plus(it.m7_1, $option.i8_1);
				return it.l8(VOID, tmp1_hand, VOID, tmp0_discard);
			};
		}
		function GameEngine$chooseOption$lambda_0($option) {
			return function(it) {
				return it.l8(VOID, VOID, removeAt(it.n7_1, $option.h8_1), plus(it.o7_1, $option.i8_1));
			};
		}
		function GameEngine$chooseOption$lambda_1($option) {
			return function(it) {
				return it.l8(VOID, removeAt(it.m7_1, $option.h8_1), VOID, plus(it.o7_1, $option.i8_1));
			};
		}
		function GameEngine$draw$lambda($letter) {
			return function(it) {
				return it.l8(dropLast(it.l7_1, 1), plus(it.m7_1, $letter));
			};
		}
		function GameEngine$enforceHandLimit$lambda($overflow) {
			return function(it) {
				return it.l8(VOID, dropLast(it.m7_1, 1), VOID, plus(it.o7_1, $overflow));
			};
		}
		function GameEngine(rng) {
			this.m8_1 = rng;
		}
		protoOf(GameEngine).n8 = function() {
			var youRoll = rollDie(this.m8_1);
			var aiRoll = rollDie(this.m8_1);
			while (youRoll === aiRoll) {
				youRoll = rollDie(this.m8_1);
				aiRoll = rollDie(this.m8_1);
			}
			var firstPlayer = youRoll > aiRoll ? Side_YOU_getInstance() : Side_AI_getInstance();
			return this.o8(shuffled(buildDeck(this), this.m8_1), shuffled(buildDeck(this), this.m8_1), firstPlayer, youRoll, aiRoll);
		};
		protoOf(GameEngine).o8 = function(youDeck, aiDeck, firstPlayer, youRoll, aiRoll) {
			var events = ArrayList_init_$Create$();
			var element = new GameStarted(firstPlayer, youRoll, aiRoll);
			events.o(element);
			var state = new GameState(new SideState(youDeck), new SideState(aiDeck), firstPlayer, firstPlayer, false);
			var inductionVariable = 0;
			if (inductionVariable < 5) do {
				inductionVariable = inductionVariable + 1 | 0;
				var _iterator__ex2g4s = listOf([Side_YOU_getInstance(), Side_AI_getInstance()]).e();
				while (_iterator__ex2g4s.f()) {
					var side = _iterator__ex2g4s.g();
					var deck = state.p7(side).l7_1;
					if (!deck.h()) {
						var letter = last(deck);
						state = state.q7(side, GameEngine$startGame$lambda(letter));
						var element_0 = new CardDealt(side, letter);
						events.o(element_0);
					}
				}
			} while (inductionVariable < 5);
			state = beginTurn(this, state, firstPlayer, events);
			return new EngineResult(state, events);
		};
		protoOf(GameEngine).p8 = function(state, command) {
			if (state.y7()) return new EngineResult(state, emptyList());
			var tmp;
			if (command instanceof PlayCard) tmp = playCard(this, state, command.k4_1);
			else if (command instanceof ChooseOption) tmp = chooseOption(this, state, command.l4_1);
			else noWhenBranchMatchedException();
			return tmp;
		};
		function removeAt(_this__u8e3s4, index) {
			var this_0 = toMutableList(_this__u8e3s4);
			this_0.w1(index);
			return this_0;
		}
		var Letter_F_instance;
		var Letter_I_instance;
		var Letter_R_instance;
		var Letter_S_instance;
		var Letter_T_instance;
		function Companion() {
			Companion_instance_0 = this;
			this.a7_1 = toList(get_entries());
		}
		var Companion_instance_0;
		function Companion_getInstance() {
			Letter_initEntries();
			if (Companion_instance_0 == null) new Companion();
			return Companion_instance_0;
		}
		function values() {
			return [
				Letter_F_getInstance(),
				Letter_I_getInstance(),
				Letter_R_getInstance(),
				Letter_S_getInstance(),
				Letter_T_getInstance()
			];
		}
		function valueOf(value) {
			switch (value) {
				case "F": return Letter_F_getInstance();
				case "I": return Letter_I_getInstance();
				case "R": return Letter_R_getInstance();
				case "S": return Letter_S_getInstance();
				case "T": return Letter_T_getInstance();
				default:
					Letter_initEntries();
					THROW_IAE("No enum constant com.first.game.domain.Letter." + value);
			}
		}
		function get_entries() {
			if ($ENTRIES == null) $ENTRIES = enumEntries(values());
			return $ENTRIES;
		}
		var Letter_entriesInitialized;
		function Letter_initEntries() {
			if (Letter_entriesInitialized) return Unit_instance;
			Letter_entriesInitialized = true;
			Letter_F_instance = new Letter("F", 0);
			Letter_I_instance = new Letter("I", 1);
			Letter_R_instance = new Letter("R", 2);
			Letter_S_instance = new Letter("S", 3);
			Letter_T_instance = new Letter("T", 4);
			Companion_getInstance();
		}
		var $ENTRIES;
		function Letter(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		var Side_YOU_instance;
		var Side_AI_instance;
		function valueOf_0(value) {
			switch (value) {
				case "YOU": return Side_YOU_getInstance();
				case "AI": return Side_AI_getInstance();
				default:
					Side_initEntries();
					THROW_IAE("No enum constant com.first.game.domain.Side." + value);
			}
		}
		var Side_entriesInitialized;
		function Side_initEntries() {
			if (Side_entriesInitialized) return Unit_instance;
			Side_entriesInitialized = true;
			Side_YOU_instance = new Side("YOU", 0);
			Side_AI_instance = new Side("AI", 1);
		}
		function Side(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		protoOf(Side).b8 = function() {
			return this.equals(Side_YOU_getInstance()) ? Side_AI_getInstance() : Side_YOU_getInstance();
		};
		function SideState(deck, hand, space, discard) {
			deck = deck === VOID ? emptyList() : deck;
			hand = hand === VOID ? emptyList() : hand;
			space = space === VOID ? emptyList() : space;
			discard = discard === VOID ? emptyList() : discard;
			this.l7_1 = deck;
			this.m7_1 = hand;
			this.n7_1 = space;
			this.o7_1 = discard;
		}
		protoOf(SideState).q8 = function(letter) {
			var tmp0 = this.n7_1;
			var tmp$ret$0;
			$l$block: {
				var tmp;
				if (isInterface(tmp0, Collection)) tmp = tmp0.h();
				else tmp = false;
				if (tmp) {
					tmp$ret$0 = 0;
					break $l$block;
				}
				var count = 0;
				var _iterator__ex2g4s = tmp0.e();
				while (_iterator__ex2g4s.f()) if (_iterator__ex2g4s.g().equals(letter)) {
					count = count + 1 | 0;
					checkCountOverflow(count);
				}
				tmp$ret$0 = count;
			}
			return tmp$ret$0;
		};
		protoOf(SideState).k8 = function() {
			var tmp0 = Companion_getInstance().a7_1;
			var tmp$ret$0;
			$l$block: {
				var tmp;
				if (isInterface(tmp0, Collection)) tmp = tmp0.h();
				else tmp = false;
				if (tmp) {
					tmp$ret$0 = 0;
					break $l$block;
				}
				var count = 0;
				var _iterator__ex2g4s = tmp0.e();
				while (_iterator__ex2g4s.f()) {
					var element = _iterator__ex2g4s.g();
					var tmp0_0 = this.n7_1;
					var tmp$ret$1;
					$l$block_1: {
						var tmp_0;
						if (isInterface(tmp0_0, Collection)) tmp_0 = tmp0_0.h();
						else tmp_0 = false;
						if (tmp_0) {
							tmp$ret$1 = false;
							break $l$block_1;
						}
						var _iterator__ex2g4s_0 = tmp0_0.e();
						while (_iterator__ex2g4s_0.f()) if (_iterator__ex2g4s_0.g().equals(element)) {
							tmp$ret$1 = true;
							break $l$block_1;
						}
						tmp$ret$1 = false;
					}
					if (tmp$ret$1) {
						count = count + 1 | 0;
						checkCountOverflow(count);
					}
				}
				tmp$ret$0 = count;
			}
			return tmp$ret$0;
		};
		protoOf(SideState).j8 = function() {
			var iterator = Companion_getInstance().a7_1.e();
			if (!iterator.f()) throw NoSuchElementException_init_$Create$();
			var l = iterator.g();
			var maxValue = this.q8(l);
			while (iterator.f()) {
				var l_0 = iterator.g();
				var v = this.q8(l_0);
				if (compareTo(maxValue, v) < 0) maxValue = v;
			}
			return maxValue;
		};
		protoOf(SideState).r8 = function(deck, hand, space, discard) {
			return new SideState(deck, hand, space, discard);
		};
		protoOf(SideState).l8 = function(deck, hand, space, discard, $super) {
			deck = deck === VOID ? this.l7_1 : deck;
			hand = hand === VOID ? this.m7_1 : hand;
			space = space === VOID ? this.n7_1 : space;
			discard = discard === VOID ? this.o7_1 : discard;
			return $super === VOID ? this.r8(deck, hand, space, discard) : $super.r8.call(this, deck, hand, space, discard);
		};
		protoOf(SideState).toString = function() {
			return "SideState(deck=" + toString(this.l7_1) + ", hand=" + toString(this.m7_1) + ", space=" + toString(this.n7_1) + ", discard=" + toString(this.o7_1) + ")";
		};
		protoOf(SideState).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof SideState)) return false;
			if (!equals(this.l7_1, other.l7_1)) return false;
			if (!equals(this.m7_1, other.m7_1)) return false;
			if (!equals(this.n7_1, other.n7_1)) return false;
			if (!equals(this.o7_1, other.o7_1)) return false;
			return true;
		};
		function Traps(forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi) {
			forbidOnYou = forbidOnYou === VOID ? null : forbidOnYou;
			forbidOnAi = forbidOnAi === VOID ? null : forbidOnAi;
			trapsOnYou = trapsOnYou === VOID ? 0 : trapsOnYou;
			trapsOnAi = trapsOnAi === VOID ? 0 : trapsOnAi;
			this.r7_1 = forbidOnYou;
			this.s7_1 = forbidOnAi;
			this.t7_1 = trapsOnYou;
			this.u7_1 = trapsOnAi;
		}
		protoOf(Traps).x7 = function(side) {
			return side.equals(Side_YOU_getInstance()) ? this.r7_1 : this.s7_1;
		};
		protoOf(Traps).v7 = function(side, letter) {
			return side.equals(Side_YOU_getInstance()) ? this.s8(letter) : this.s8(VOID, letter);
		};
		protoOf(Traps).c8 = function(side) {
			return side.equals(Side_YOU_getInstance()) ? this.t7_1 : this.u7_1;
		};
		protoOf(Traps).d8 = function(side, count) {
			return side.equals(Side_YOU_getInstance()) ? this.s8(VOID, VOID, count) : this.s8(VOID, VOID, VOID, count);
		};
		protoOf(Traps).t8 = function(forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi) {
			return new Traps(forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi);
		};
		protoOf(Traps).s8 = function(forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi, $super) {
			forbidOnYou = forbidOnYou === VOID ? this.r7_1 : forbidOnYou;
			forbidOnAi = forbidOnAi === VOID ? this.s7_1 : forbidOnAi;
			trapsOnYou = trapsOnYou === VOID ? this.t7_1 : trapsOnYou;
			trapsOnAi = trapsOnAi === VOID ? this.u7_1 : trapsOnAi;
			return $super === VOID ? this.t8(forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi) : $super.t8.call(this, forbidOnYou, forbidOnAi, trapsOnYou, trapsOnAi);
		};
		protoOf(Traps).toString = function() {
			return "Traps(forbidOnYou=" + toString_0(this.r7_1) + ", forbidOnAi=" + toString_0(this.s7_1) + ", trapsOnYou=" + this.t7_1 + ", trapsOnAi=" + this.u7_1 + ")";
		};
		protoOf(Traps).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof Traps)) return false;
			if (!equals(this.r7_1, other.r7_1)) return false;
			if (!equals(this.s7_1, other.s7_1)) return false;
			if (!(this.t7_1 === other.t7_1)) return false;
			if (!(this.u7_1 === other.u7_1)) return false;
			return true;
		};
		var Phase_AWAITING_PLAY_instance;
		var Phase_AWAITING_CHOICE_instance;
		var Phase_GAME_OVER_instance;
		function valueOf_1(value) {
			switch (value) {
				case "AWAITING_PLAY": return Phase_AWAITING_PLAY_getInstance();
				case "AWAITING_CHOICE": return Phase_AWAITING_CHOICE_getInstance();
				case "GAME_OVER": return Phase_GAME_OVER_getInstance();
				default:
					Phase_initEntries();
					THROW_IAE("No enum constant com.first.game.domain.Phase." + value);
			}
		}
		var Phase_entriesInitialized;
		function Phase_initEntries() {
			if (Phase_entriesInitialized) return Unit_instance;
			Phase_entriesInitialized = true;
			Phase_AWAITING_PLAY_instance = new Phase("AWAITING_PLAY", 0);
			Phase_AWAITING_CHOICE_instance = new Phase("AWAITING_CHOICE", 1);
			Phase_GAME_OVER_instance = new Phase("GAME_OVER", 2);
		}
		function Phase(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		var ChoiceKind_FORBID_LETTER_instance;
		var ChoiceKind_RECOVER_LETTER_instance;
		var ChoiceKind_STEAL_TARGET_instance;
		var ChoiceKind_TRAP_DISCARD_instance;
		function valueOf_2(value) {
			switch (value) {
				case "FORBID_LETTER": return ChoiceKind_FORBID_LETTER_getInstance();
				case "RECOVER_LETTER": return ChoiceKind_RECOVER_LETTER_getInstance();
				case "STEAL_TARGET": return ChoiceKind_STEAL_TARGET_getInstance();
				case "TRAP_DISCARD": return ChoiceKind_TRAP_DISCARD_getInstance();
				default:
					ChoiceKind_initEntries();
					THROW_IAE("No enum constant com.first.game.domain.ChoiceKind." + value);
			}
		}
		var ChoiceKind_entriesInitialized;
		function ChoiceKind_initEntries() {
			if (ChoiceKind_entriesInitialized) return Unit_instance;
			ChoiceKind_entriesInitialized = true;
			ChoiceKind_FORBID_LETTER_instance = new ChoiceKind("FORBID_LETTER", 0);
			ChoiceKind_RECOVER_LETTER_instance = new ChoiceKind("RECOVER_LETTER", 1);
			ChoiceKind_STEAL_TARGET_instance = new ChoiceKind("STEAL_TARGET", 2);
			ChoiceKind_TRAP_DISCARD_instance = new ChoiceKind("TRAP_DISCARD", 3);
		}
		function ChoiceKind(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		function ChoiceOption(index, letter) {
			this.h8_1 = index;
			this.i8_1 = letter;
		}
		protoOf(ChoiceOption).toString = function() {
			return "ChoiceOption(index=" + this.h8_1 + ", letter=" + this.i8_1.toString() + ")";
		};
		protoOf(ChoiceOption).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof ChoiceOption)) return false;
			if (!(this.h8_1 === other.h8_1)) return false;
			if (!this.i8_1.equals(other.i8_1)) return false;
			return true;
		};
		function PendingChoice(side, kind, options) {
			this.e8_1 = side;
			this.f8_1 = kind;
			this.g8_1 = options;
		}
		protoOf(PendingChoice).u8 = function(side, kind, options) {
			return new PendingChoice(side, kind, options);
		};
		protoOf(PendingChoice).v8 = function(side, kind, options, $super) {
			side = side === VOID ? this.e8_1 : side;
			kind = kind === VOID ? this.f8_1 : kind;
			options = options === VOID ? this.g8_1 : options;
			return $super === VOID ? this.u8(side, kind, options) : $super.u8.call(this, side, kind, options);
		};
		protoOf(PendingChoice).toString = function() {
			return "PendingChoice(side=" + this.e8_1.toString() + ", kind=" + this.f8_1.toString() + ", options=" + toString(this.g8_1) + ")";
		};
		protoOf(PendingChoice).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof PendingChoice)) return false;
			if (!this.e8_1.equals(other.e8_1)) return false;
			if (!this.f8_1.equals(other.f8_1)) return false;
			if (!equals(this.g8_1, other.g8_1)) return false;
			return true;
		};
		var EndReason_FIRST_SET_instance;
		var EndReason_FIVE_OF_A_KIND_instance;
		var EndReason_DECK_OUT_instance;
		var EndReason_TIMEOUT_instance;
		var EndReason_SURRENDER_instance;
		function valueOf_3(value) {
			switch (value) {
				case "FIRST_SET": return EndReason_FIRST_SET_getInstance();
				case "FIVE_OF_A_KIND": return EndReason_FIVE_OF_A_KIND_getInstance();
				case "DECK_OUT": return EndReason_DECK_OUT_getInstance();
				case "TIMEOUT": return EndReason_TIMEOUT_getInstance();
				case "SURRENDER": return EndReason_SURRENDER_getInstance();
				default:
					EndReason_initEntries();
					THROW_IAE("No enum constant com.first.game.domain.EndReason." + value);
			}
		}
		var EndReason_entriesInitialized;
		function EndReason_initEntries() {
			if (EndReason_entriesInitialized) return Unit_instance;
			EndReason_entriesInitialized = true;
			EndReason_FIRST_SET_instance = new EndReason("FIRST_SET", 0);
			EndReason_FIVE_OF_A_KIND_instance = new EndReason("FIVE_OF_A_KIND", 1);
			EndReason_DECK_OUT_instance = new EndReason("DECK_OUT", 2);
			EndReason_TIMEOUT_instance = new EndReason("TIMEOUT", 3);
			EndReason_SURRENDER_instance = new EndReason("SURRENDER", 4);
		}
		function EndReason(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		function Outcome(winner, reason) {
			this.w8_1 = winner;
			this.x8_1 = reason;
		}
		protoOf(Outcome).y8 = function(winner, reason) {
			return new Outcome(winner, reason);
		};
		protoOf(Outcome).z8 = function(winner, reason, $super) {
			winner = winner === VOID ? this.w8_1 : winner;
			reason = reason === VOID ? this.x8_1 : reason;
			return $super === VOID ? this.y8(winner, reason) : $super.y8.call(this, winner, reason);
		};
		protoOf(Outcome).toString = function() {
			return "Outcome(winner=" + this.w8_1.toString() + ", reason=" + this.x8_1.toString() + ")";
		};
		protoOf(Outcome).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof Outcome)) return false;
			if (!this.w8_1.equals(other.w8_1)) return false;
			if (!this.x8_1.equals(other.x8_1)) return false;
			return true;
		};
		function GameState(you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber) {
			traps = traps === VOID ? new Traps() : traps;
			phase = phase === VOID ? Phase_AWAITING_PLAY_getInstance() : phase;
			pending = pending === VOID ? null : pending;
			outcome = outcome === VOID ? null : outcome;
			turnNumber = turnNumber === VOID ? 0 : turnNumber;
			this.b7_1 = you;
			this.c7_1 = ai;
			this.d7_1 = turn;
			this.e7_1 = firstPlayer;
			this.f7_1 = firstTurnDone;
			this.g7_1 = traps;
			this.h7_1 = phase;
			this.i7_1 = pending;
			this.j7_1 = outcome;
			this.k7_1 = turnNumber;
		}
		protoOf(GameState).p7 = function(s) {
			return s.equals(Side_YOU_getInstance()) ? this.b7_1 : this.c7_1;
		};
		protoOf(GameState).q7 = function(s, transform) {
			return s.equals(Side_YOU_getInstance()) ? this.w7(transform(this.b7_1)) : this.w7(VOID, transform(this.c7_1));
		};
		protoOf(GameState).y7 = function() {
			return this.h7_1.equals(Phase_GAME_OVER_getInstance());
		};
		protoOf(GameState).a9 = function() {
			var tmp0_safe_receiver = this.i7_1;
			var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e8_1;
			return tmp1_elvis_lhs == null ? this.d7_1 : tmp1_elvis_lhs;
		};
		protoOf(GameState).b9 = function(you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber) {
			return new GameState(you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber);
		};
		protoOf(GameState).w7 = function(you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber, $super) {
			you = you === VOID ? this.b7_1 : you;
			ai = ai === VOID ? this.c7_1 : ai;
			turn = turn === VOID ? this.d7_1 : turn;
			firstPlayer = firstPlayer === VOID ? this.e7_1 : firstPlayer;
			firstTurnDone = firstTurnDone === VOID ? this.f7_1 : firstTurnDone;
			traps = traps === VOID ? this.g7_1 : traps;
			phase = phase === VOID ? this.h7_1 : phase;
			pending = pending === VOID ? this.i7_1 : pending;
			outcome = outcome === VOID ? this.j7_1 : outcome;
			turnNumber = turnNumber === VOID ? this.k7_1 : turnNumber;
			return $super === VOID ? this.b9(you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber) : $super.b9.call(this, you, ai, turn, firstPlayer, firstTurnDone, traps, phase, pending, outcome, turnNumber);
		};
		protoOf(GameState).toString = function() {
			return "GameState(you=" + this.b7_1.toString() + ", ai=" + this.c7_1.toString() + ", turn=" + this.d7_1.toString() + ", firstPlayer=" + this.e7_1.toString() + ", firstTurnDone=" + this.f7_1 + ", traps=" + this.g7_1.toString() + ", phase=" + this.h7_1.toString() + ", pending=" + toString_0(this.i7_1) + ", outcome=" + toString_0(this.j7_1) + ", turnNumber=" + this.k7_1 + ")";
		};
		protoOf(GameState).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof GameState)) return false;
			if (!this.b7_1.equals(other.b7_1)) return false;
			if (!this.c7_1.equals(other.c7_1)) return false;
			if (!this.d7_1.equals(other.d7_1)) return false;
			if (!this.e7_1.equals(other.e7_1)) return false;
			if (!(this.f7_1 === other.f7_1)) return false;
			if (!this.g7_1.equals(other.g7_1)) return false;
			if (!this.h7_1.equals(other.h7_1)) return false;
			if (!equals(this.i7_1, other.i7_1)) return false;
			if (!equals(this.j7_1, other.j7_1)) return false;
			if (!(this.k7_1 === other.k7_1)) return false;
			return true;
		};
		function Letter_F_getInstance() {
			Letter_initEntries();
			return Letter_F_instance;
		}
		function Letter_I_getInstance() {
			Letter_initEntries();
			return Letter_I_instance;
		}
		function Letter_R_getInstance() {
			Letter_initEntries();
			return Letter_R_instance;
		}
		function Letter_S_getInstance() {
			Letter_initEntries();
			return Letter_S_instance;
		}
		function Letter_T_getInstance() {
			Letter_initEntries();
			return Letter_T_instance;
		}
		function Side_YOU_getInstance() {
			Side_initEntries();
			return Side_YOU_instance;
		}
		function Side_AI_getInstance() {
			Side_initEntries();
			return Side_AI_instance;
		}
		function Phase_AWAITING_PLAY_getInstance() {
			Phase_initEntries();
			return Phase_AWAITING_PLAY_instance;
		}
		function Phase_AWAITING_CHOICE_getInstance() {
			Phase_initEntries();
			return Phase_AWAITING_CHOICE_instance;
		}
		function Phase_GAME_OVER_getInstance() {
			Phase_initEntries();
			return Phase_GAME_OVER_instance;
		}
		function ChoiceKind_FORBID_LETTER_getInstance() {
			ChoiceKind_initEntries();
			return ChoiceKind_FORBID_LETTER_instance;
		}
		function ChoiceKind_RECOVER_LETTER_getInstance() {
			ChoiceKind_initEntries();
			return ChoiceKind_RECOVER_LETTER_instance;
		}
		function ChoiceKind_STEAL_TARGET_getInstance() {
			ChoiceKind_initEntries();
			return ChoiceKind_STEAL_TARGET_instance;
		}
		function ChoiceKind_TRAP_DISCARD_getInstance() {
			ChoiceKind_initEntries();
			return ChoiceKind_TRAP_DISCARD_instance;
		}
		function EndReason_FIRST_SET_getInstance() {
			EndReason_initEntries();
			return EndReason_FIRST_SET_instance;
		}
		function EndReason_FIVE_OF_A_KIND_getInstance() {
			EndReason_initEntries();
			return EndReason_FIVE_OF_A_KIND_instance;
		}
		function EndReason_DECK_OUT_getInstance() {
			EndReason_initEntries();
			return EndReason_DECK_OUT_instance;
		}
		function EndReason_TIMEOUT_getInstance() {
			EndReason_initEntries();
			return EndReason_TIMEOUT_instance;
		}
		function EndReason_SURRENDER_getInstance() {
			EndReason_initEntries();
			return EndReason_SURRENDER_instance;
		}
		function SeededRng(seed) {
			this.c9_1 = Random(seed);
		}
		protoOf(SeededRng).z2 = function(bound) {
			return this.c9_1.z2(bound);
		};
		function rollDie(_this__u8e3s4) {
			return _this__u8e3s4.z2(6) + 1 | 0;
		}
		function shuffled(_this__u8e3s4, rng) {
			var result = toMutableList(_this__u8e3s4);
			var inductionVariable = get_lastIndex(result);
			if (1 <= inductionVariable) do {
				var i = inductionVariable;
				inductionVariable = inductionVariable + -1 | 0;
				var j = rng.z2(i + 1 | 0);
				var tmp = result.i(i);
				result.x1(i, result.i(j));
				result.x1(j, tmp);
			} while (1 <= inductionVariable);
			return result;
		}
		function CommandCodec() {}
		protoOf(CommandCodec).d9 = function(raw) {
			var parts = split(raw, charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(parts.j() >= 2)) throw IllegalArgumentException_init_$Create$(toString("команда должна быть вида kind;index"));
			var tmp0_elvis_lhs = toIntOrNull(parts.i(1));
			var tmp;
			if (tmp0_elvis_lhs == null) throw IllegalArgumentException_init_$Create$("индекс не число: " + parts.i(1));
			else tmp = tmp0_elvis_lhs;
			var index = tmp;
			var tmp_0;
			switch (parts.i(0)) {
				case "play":
					tmp_0 = new PlayCard(index);
					break;
				case "choose":
					tmp_0 = new ChooseOption(index);
					break;
				default: throw IllegalArgumentException_init_$Create$("неизвестная команда: " + parts.i(0));
			}
			return tmp_0;
		};
		protoOf(CommandCodec).e9 = function(raw) {
			var tmp;
			try {
				tmp = _Result___init__impl__xyqfz8(this.d9(raw));
			} catch ($p) {
				var tmp_0;
				if ($p instanceof Error) tmp_0 = _Result___init__impl__xyqfz8(createFailure($p));
				else throw $p;
				tmp = tmp_0;
			}
			var this_0 = tmp;
			var tmp_1;
			if (_Result___get_isFailure__impl__jpiriv(this_0)) tmp_1 = null;
			else {
				var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
				tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
			}
			return tmp_1;
		};
		var CommandCodec_instance;
		function decodeOne$side(p, index) {
			return valueOf_0(p.i(index));
		}
		function decodeOne$letter(p, index) {
			return valueOf(p.i(index));
		}
		function decodeOne$int(p, index) {
			return toInt(p.i(index));
		}
		function EventCodec$encodeOne$ref(p0) {
			var l = function(_this__u8e3s4) {
				return p0.f9(_this__u8e3s4);
			};
			l.callableName = "encodeOne";
			return l;
		}
		function EventCodec$encodeOne$lambda(it) {
			return "" + it.h8_1 + ":" + it.i8_1.toString();
		}
		function EventCodec() {}
		protoOf(EventCodec).g9 = function(events) {
			return joinToString(events, "\n", VOID, VOID, VOID, VOID, EventCodec$encodeOne$ref(this));
		};
		protoOf(EventCodec).d9 = function(raw) {
			var tmp;
			if (charSequenceLength(raw) === 0) tmp = emptyList();
			else {
				var tmp0 = split(raw, charArrayOf([_Char___init__impl__6a9atx(10)]));
				var destination = ArrayList_init_$Create$();
				var _iterator__ex2g4s = tmp0.e();
				while (_iterator__ex2g4s.f()) {
					var element = _iterator__ex2g4s.g();
					if (charSequenceLength(element) > 0) destination.o(element);
				}
				var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
				var _iterator__ex2g4s_0 = destination.e();
				while (_iterator__ex2g4s_0.f()) {
					var item = _iterator__ex2g4s_0.g();
					var tmp$ret$5 = this.h9(item);
					destination_0.o(tmp$ret$5);
				}
				tmp = destination_0;
			}
			return tmp;
		};
		protoOf(EventCodec).e9 = function(raw) {
			var tmp;
			try {
				tmp = _Result___init__impl__xyqfz8(this.d9(raw));
			} catch ($p) {
				var tmp_0;
				if ($p instanceof Error) tmp_0 = _Result___init__impl__xyqfz8(createFailure($p));
				else throw $p;
				tmp = tmp_0;
			}
			var this_0 = tmp;
			var tmp_1;
			if (_Result___get_isFailure__impl__jpiriv(this_0)) tmp_1 = null;
			else {
				var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
				tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
			}
			return tmp_1;
		};
		protoOf(EventCodec).f9 = function(event) {
			var tmp;
			if (event instanceof GameStarted) tmp = "START;" + event.m4_1.toString() + ";" + event.n4_1 + ";" + event.o4_1;
			else if (event instanceof CardDealt) tmp = "DEAL;" + event.q4_1.toString() + ";" + event.r4_1.toString();
			else if (event instanceof TurnBegan) tmp = "TURN;" + event.u4_1.toString() + ";" + event.v4_1;
			else if (event instanceof CardDrawn) tmp = "DRAW;" + event.y4_1.toString() + ";" + event.z4_1.toString() + ";" + event.a5_1;
			else if (event instanceof HandOverflow) tmp = "OVERFLOW;" + event.d5_1.toString() + ";" + event.e5_1.toString() + ";" + event.f5_1;
			else if (event instanceof TrapTriggered) tmp = "TRAPHIT;" + event.h5_1.toString() + ";" + event.i5_1.toString() + ";" + event.j5_1 + ";" + event.k5_1;
			else if (event instanceof TrapFizzled) tmp = "TRAPMISS;" + event.n5_1.toString() + ";" + event.o5_1;
			else if (event instanceof TurnSkipped) tmp = "SKIP;" + event.q5_1.toString();
			else if (event instanceof CardPlayed) tmp = "PLAY;" + event.s5_1.toString() + ";" + event.t5_1.toString() + ";" + event.u5_1;
			else if (event instanceof CardForbidden) tmp = "BLOCKED;" + event.w5_1.toString() + ";" + event.x5_1.toString() + ";" + event.y5_1;
			else if (event instanceof ForbidSet) tmp = "FORBID;" + event.a6_1.toString() + ";" + event.b6_1.toString();
			else if (event instanceof ForbidBroken) tmp = "UNFORBID;" + event.d6_1.toString() + ";" + event.e6_1.toString();
			else if (event instanceof CardRecovered) tmp = "RECOVER;" + event.g6_1.toString() + ";" + event.h6_1.toString();
			else if (event instanceof CardStolen) tmp = "STEAL;" + event.j6_1.toString() + ";" + event.k6_1.toString() + ";" + event.l6_1;
			else if (event instanceof TrapSet) tmp = "TRAP;" + event.n6_1.toString() + ";" + event.o6_1;
			else if (event instanceof EffectFizzled) tmp = "FIZZLE;" + event.q6_1.toString() + ";" + event.r6_1.toString();
			else if (event instanceof ChoiceRequired) {
				var options = joinToString(event.t6_1.g8_1, ",", VOID, VOID, VOID, VOID, EventCodec$encodeOne$lambda);
				tmp = "CHOICE;" + event.t6_1.e8_1.toString() + ";" + event.t6_1.f8_1.toString() + ";" + options;
			} else if (event instanceof TurnEnded) tmp = "ENDTURN;" + event.v6_1.toString();
			else if (event instanceof GameEnded) tmp = "END;" + event.w6_1.w8_1.toString() + ";" + event.w6_1.x8_1.toString();
			else noWhenBranchMatchedException();
			return tmp;
		};
		protoOf(EventCodec).h9 = function(line) {
			var p = split(line, charArrayOf([_Char___init__impl__6a9atx(59)]));
			var tmp;
			switch (p.i(0)) {
				case "START":
					tmp = new GameStarted(decodeOne$side(p, 1), decodeOne$int(p, 2), decodeOne$int(p, 3));
					break;
				case "DEAL":
					tmp = new CardDealt(decodeOne$side(p, 1), decodeOne$letter(p, 2));
					break;
				case "TURN":
					tmp = new TurnBegan(decodeOne$side(p, 1), decodeOne$int(p, 2));
					break;
				case "DRAW":
					tmp = new CardDrawn(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3));
					break;
				case "OVERFLOW":
					tmp = new HandOverflow(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3));
					break;
				case "TRAPHIT":
					tmp = new TrapTriggered(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3), decodeOne$int(p, 4));
					break;
				case "TRAPMISS":
					tmp = new TrapFizzled(decodeOne$side(p, 1), decodeOne$int(p, 2));
					break;
				case "SKIP":
					tmp = new TurnSkipped(decodeOne$side(p, 1));
					break;
				case "PLAY":
					tmp = new CardPlayed(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3));
					break;
				case "BLOCKED":
					tmp = new CardForbidden(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3));
					break;
				case "FORBID":
					tmp = new ForbidSet(decodeOne$side(p, 1), decodeOne$letter(p, 2));
					break;
				case "UNFORBID":
					tmp = new ForbidBroken(decodeOne$side(p, 1), decodeOne$letter(p, 2));
					break;
				case "RECOVER":
					tmp = new CardRecovered(decodeOne$side(p, 1), decodeOne$letter(p, 2));
					break;
				case "STEAL":
					tmp = new CardStolen(decodeOne$side(p, 1), decodeOne$letter(p, 2), decodeOne$int(p, 3));
					break;
				case "TRAP":
					tmp = new TrapSet(decodeOne$side(p, 1), decodeOne$int(p, 2));
					break;
				case "FIZZLE":
					tmp = new EffectFizzled(decodeOne$side(p, 1), decodeOne$letter(p, 2));
					break;
				case "CHOICE":
					var tmp_0 = decodeOne$side(p, 1);
					var tmp_1 = valueOf_2(p.i(2));
					var tmp0 = split(p.i(3), charArrayOf([_Char___init__impl__6a9atx(44)]));
					var destination = ArrayList_init_$Create$();
					var _iterator__ex2g4s = tmp0.e();
					while (_iterator__ex2g4s.f()) {
						var element = _iterator__ex2g4s.g();
						if (charSequenceLength(element) > 0) destination.o(element);
					}
					var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
					var _iterator__ex2g4s_0 = destination.e();
					while (_iterator__ex2g4s_0.f()) {
						var _destruct__k2r9zo = split(_iterator__ex2g4s_0.g(), charArrayOf([_Char___init__impl__6a9atx(58)]));
						var index = _destruct__k2r9zo.i(0);
						var value = _destruct__k2r9zo.i(1);
						var tmp$ret$6 = new ChoiceOption(toInt(index), valueOf(value));
						destination_0.o(tmp$ret$6);
					}
					tmp = new ChoiceRequired(new PendingChoice(tmp_0, tmp_1, destination_0));
					break;
				case "ENDTURN":
					tmp = new TurnEnded(decodeOne$side(p, 1));
					break;
				case "END":
					tmp = new GameEnded(new Outcome(decodeOne$side(p, 1), valueOf_3(p.i(2))));
					break;
				default: throw IllegalArgumentException_init_$Create$("неизвестное событие: " + p.i(0));
			}
			return tmp;
		};
		var EventCodec_instance;
		var MatchError_BAD_STATE_instance;
		var MatchError_BAD_COMMAND_instance;
		var MatchError_MATCH_FINISHED_instance;
		var MatchError_NOT_YOUR_TURN_instance;
		var MatchError_ILLEGAL_COMMAND_instance;
		var MatchError_entriesInitialized;
		function MatchError_initEntries() {
			if (MatchError_entriesInitialized) return Unit_instance;
			MatchError_entriesInitialized = true;
			MatchError_BAD_STATE_instance = new MatchError("BAD_STATE", 0);
			MatchError_BAD_COMMAND_instance = new MatchError("BAD_COMMAND", 1);
			MatchError_MATCH_FINISHED_instance = new MatchError("MATCH_FINISHED", 2);
			MatchError_NOT_YOUR_TURN_instance = new MatchError("NOT_YOUR_TURN", 3);
			MatchError_ILLEGAL_COMMAND_instance = new MatchError("ILLEGAL_COMMAND", 4);
		}
		function MatchError(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		function Companion_0() {}
		protoOf(Companion_0).i9 = function(error, state) {
			return new MatchResult(false, error, state, "");
		};
		protoOf(Companion_0).j9 = function(error, state, $super) {
			state = state === VOID ? "" : state;
			return $super === VOID ? this.i9(error, state) : $super.i9.call(this, error, state);
		};
		var Companion_instance_1;
		function MatchResult(ok, error, state, events) {
			this.k9_1 = ok;
			this.l9_1 = error;
			this.m9_1 = state;
			this.n9_1 = events;
		}
		protoOf(MatchResult).toString = function() {
			return "MatchResult(ok=" + this.k9_1 + ", error=" + toString_0(this.l9_1) + ", state=" + this.m9_1 + ", events=" + this.n9_1 + ")";
		};
		protoOf(MatchResult).equals = function(other) {
			if (this === other) return true;
			if (!(other instanceof MatchResult)) return false;
			if (!(this.k9_1 === other.k9_1)) return false;
			if (!equals(this.l9_1, other.l9_1)) return false;
			if (!(this.m9_1 === other.m9_1)) return false;
			if (!(this.n9_1 === other.n9_1)) return false;
			return true;
		};
		function MatchService() {
			MatchService_instance = this;
			this.o9_1 = new Long(-0x7bdddcdb, -873292572);
			this.p9_1 = new Long(435, 256);
		}
		protoOf(MatchService).q9 = function(seed) {
			var result = new GameEngine(new SeededRng(this.r9(seed))).n8();
			return new MatchResult(true, null, StateCodec_instance.u9(result.y6_1), EventCodec_instance.g9(result.z6_1));
		};
		protoOf(MatchService).v9 = function(stateRaw, seat, commandRaw, seed) {
			var tmp0_elvis_lhs = StateCodec_instance.e9(stateRaw);
			var tmp;
			if (tmp0_elvis_lhs == null) return Companion_instance_1.j9(MatchError_BAD_STATE_getInstance());
			else tmp = tmp0_elvis_lhs;
			var state = tmp;
			if (state.y7()) return Companion_instance_1.i9(MatchError_MATCH_FINISHED_getInstance(), stateRaw);
			var tmp1_elvis_lhs = CommandCodec_instance.e9(commandRaw);
			var tmp_0;
			if (tmp1_elvis_lhs == null) return Companion_instance_1.i9(MatchError_BAD_COMMAND_getInstance(), stateRaw);
			else tmp_0 = tmp1_elvis_lhs;
			var command = tmp_0;
			if (!state.a9().equals(seat.y9())) return Companion_instance_1.i9(MatchError_NOT_YOUR_TURN_getInstance(), stateRaw);
			var result = new GameEngine(new SeededRng(this.r9(seed))).p8(state, command);
			if (result.z6_1.h()) return Companion_instance_1.i9(MatchError_ILLEGAL_COMMAND_getInstance(), stateRaw);
			return new MatchResult(true, null, StateCodec_instance.u9(result.y6_1), EventCodec_instance.g9(result.z6_1));
		};
		protoOf(MatchService).z9 = function(stateRaw, winner, reason) {
			var tmp0_elvis_lhs = StateCodec_instance.e9(stateRaw);
			var tmp;
			if (tmp0_elvis_lhs == null) return Companion_instance_1.j9(MatchError_BAD_STATE_getInstance());
			else tmp = tmp0_elvis_lhs;
			var state = tmp;
			if (state.y7()) return Companion_instance_1.i9(MatchError_MATCH_FINISHED_getInstance(), stateRaw);
			var outcome = new Outcome(winner.y9(), reason);
			var finished = state.w7(VOID, VOID, VOID, VOID, VOID, VOID, Phase_GAME_OVER_getInstance(), null, outcome);
			return new MatchResult(true, null, StateCodec_instance.u9(finished), EventCodec_instance.g9(listOf_0(new GameEnded(outcome))));
		};
		protoOf(MatchService).aa = function(stateRaw, seat) {
			var tmp0_safe_receiver = StateCodec_instance.e9(stateRaw);
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else tmp = Redact_getInstance().da(Mirror_instance.ba(tmp0_safe_receiver, seat), Side_YOU_getInstance());
			var tmp1_safe_receiver = tmp;
			var tmp_0;
			if (tmp1_safe_receiver == null) tmp_0 = null;
			else tmp_0 = StateCodec_instance.u9(tmp1_safe_receiver);
			return tmp_0;
		};
		protoOf(MatchService).ea = function(eventsRaw, seat) {
			var tmp0_safe_receiver = EventCodec_instance.e9(eventsRaw);
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else tmp = Redact_getInstance().ga(Mirror_instance.fa(tmp0_safe_receiver, seat), Side_YOU_getInstance());
			var tmp1_safe_receiver = tmp;
			var tmp_0;
			if (tmp1_safe_receiver == null) tmp_0 = null;
			else tmp_0 = EventCodec_instance.g9(tmp1_safe_receiver);
			return tmp_0;
		};
		protoOf(MatchService).ha = function(stateRaw) {
			var tmp0_safe_receiver = StateCodec_instance.e9(stateRaw);
			return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y7()) === true;
		};
		protoOf(MatchService).ia = function(stateRaw) {
			var tmp0_safe_receiver = StateCodec_instance.e9(stateRaw);
			var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j7_1;
			var tmp;
			if (tmp1_safe_receiver == null) tmp = null;
			else tmp = Companion_instance_2.ja(tmp1_safe_receiver.w8_1);
			return tmp;
		};
		protoOf(MatchService).ka = function(stateRaw) {
			var tmp0_safe_receiver = StateCodec_instance.e9(stateRaw);
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else {
				var tmp_0;
				if (!tmp0_safe_receiver.y7()) tmp_0 = tmp0_safe_receiver;
				else tmp_0 = null;
				tmp = tmp_0;
			}
			var tmp1_safe_receiver = tmp;
			var tmp_1;
			if (tmp1_safe_receiver == null) tmp_1 = null;
			else tmp_1 = Companion_instance_2.ja(tmp1_safe_receiver.a9());
			return tmp_1;
		};
		protoOf(MatchService).r9 = function(raw) {
			var tmp0_safe_receiver = toLongOrNull(raw);
			if (tmp0_safe_receiver == null);
			else return tmp0_safe_receiver;
			var hash = new Long(-0x7bdddcdb, -873292572);
			var inductionVariable = 0;
			var last = raw.length;
			while (inductionVariable < last) {
				var char = charCodeAt(raw, inductionVariable);
				inductionVariable = inductionVariable + 1 | 0;
				hash = bitwiseXor(hash, fromInt(Char__toInt_impl_vasixd(char)));
				hash = multiply(hash, new Long(435, 256));
			}
			return hash;
		};
		var MatchService_instance;
		function MatchService_getInstance() {
			if (MatchService_instance == null) new MatchService();
			return MatchService_instance;
		}
		function MatchError_BAD_STATE_getInstance() {
			MatchError_initEntries();
			return MatchError_BAD_STATE_instance;
		}
		function MatchError_BAD_COMMAND_getInstance() {
			MatchError_initEntries();
			return MatchError_BAD_COMMAND_instance;
		}
		function MatchError_MATCH_FINISHED_getInstance() {
			MatchError_initEntries();
			return MatchError_MATCH_FINISHED_instance;
		}
		function MatchError_NOT_YOUR_TURN_getInstance() {
			MatchError_initEntries();
			return MatchError_NOT_YOUR_TURN_instance;
		}
		function MatchError_ILLEGAL_COMMAND_getInstance() {
			MatchError_initEntries();
			return MatchError_ILLEGAL_COMMAND_instance;
		}
		function Mirror() {}
		protoOf(Mirror).ba = function(state, seat) {
			return seat.equals(Seat_A_getInstance()) ? state : this.la(state);
		};
		protoOf(Mirror).fa = function(events, seat) {
			var tmp;
			if (seat.equals(Seat_A_getInstance())) tmp = events;
			else {
				var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(events, 10));
				var _iterator__ex2g4s = events.e();
				while (_iterator__ex2g4s.f()) {
					var item = _iterator__ex2g4s.g();
					var tmp$ret$0 = this.ma(item);
					destination.o(tmp$ret$0);
				}
				tmp = destination;
			}
			return tmp;
		};
		protoOf(Mirror).la = function(state) {
			var tmp = state.d7_1.b8();
			var tmp_0 = state.e7_1.b8();
			var tmp_1 = new Traps(state.g7_1.s7_1, state.g7_1.r7_1, state.g7_1.u7_1, state.g7_1.t7_1);
			var tmp0_safe_receiver = state.i7_1;
			var tmp_2;
			if (tmp0_safe_receiver == null) tmp_2 = null;
			else tmp_2 = tmp0_safe_receiver.v8(tmp0_safe_receiver.e8_1.b8());
			var tmp_3 = tmp_2;
			var tmp1_safe_receiver = state.j7_1;
			var tmp_4;
			if (tmp1_safe_receiver == null) tmp_4 = null;
			else tmp_4 = tmp1_safe_receiver.z8(tmp1_safe_receiver.w8_1.b8());
			return new GameState(state.c7_1, state.b7_1, tmp, tmp_0, state.f7_1, tmp_1, state.h7_1, tmp_3, tmp_4, state.k7_1);
		};
		protoOf(Mirror).ma = function(event) {
			var tmp;
			if (event instanceof GameStarted) tmp = event.p4(event.m4_1.b8(), event.o4_1, event.n4_1);
			else if (event instanceof CardDealt) tmp = event.t4(event.q4_1.b8());
			else if (event instanceof TurnBegan) tmp = event.x4(event.u4_1.b8());
			else if (event instanceof CardDrawn) tmp = event.c5(event.y4_1.b8());
			else if (event instanceof HandOverflow) tmp = event.g5(event.d5_1.b8());
			else if (event instanceof TrapTriggered) tmp = event.m5(event.h5_1.b8());
			else if (event instanceof TrapFizzled) tmp = event.p5(event.n5_1.b8());
			else if (event instanceof TurnSkipped) tmp = event.r5(event.q5_1.b8());
			else if (event instanceof CardPlayed) tmp = event.v5(event.s5_1.b8());
			else if (event instanceof CardForbidden) tmp = event.z5(event.w5_1.b8());
			else if (event instanceof ForbidSet) tmp = event.c6(event.a6_1.b8());
			else if (event instanceof ForbidBroken) tmp = event.f6(event.d6_1.b8());
			else if (event instanceof CardRecovered) tmp = event.i6(event.g6_1.b8());
			else if (event instanceof CardStolen) tmp = event.m6(event.j6_1.b8());
			else if (event instanceof TrapSet) tmp = event.p6(event.n6_1.b8());
			else if (event instanceof EffectFizzled) tmp = event.s6(event.q6_1.b8());
			else if (event instanceof ChoiceRequired) tmp = event.u6(event.t6_1.v8(event.t6_1.e8_1.b8()));
			else if (event instanceof TurnEnded) tmp = event.r5(event.v6_1.b8());
			else if (event instanceof GameEnded) tmp = event.x6(event.w6_1.z8(event.w6_1.w8_1.b8()));
			else noWhenBranchMatchedException();
			return tmp;
		};
		var Mirror_instance;
		function redactEvent($this, event, viewer) {
			var tmp;
			var tmp_0;
			if (event instanceof CardDealt) tmp_0 = !event.q4_1.equals(viewer);
			else tmp_0 = false;
			if (tmp_0) tmp = event.t4(VOID, $this.ca_1);
			else {
				var tmp_1;
				if (event instanceof CardDrawn) tmp_1 = !event.y4_1.equals(viewer);
				else tmp_1 = false;
				if (tmp_1) tmp = event.c5(VOID, $this.ca_1);
				else {
					var tmp_2;
					if (event instanceof ChoiceRequired) tmp_2 = !event.t6_1.e8_1.equals(viewer);
					else tmp_2 = false;
					if (tmp_2) tmp = event.u6(event.t6_1.v8(VOID, VOID, emptyList()));
					else tmp = event;
				}
			}
			return tmp;
		}
		function hideDeck($this, _this__u8e3s4) {
			var size = _this__u8e3s4.l7_1.j();
			var list = ArrayList_init_$Create$_0(size);
			var inductionVariable = 0;
			if (inductionVariable < size) do {
				inductionVariable = inductionVariable + 1 | 0;
				var tmp$ret$0 = Redact_getInstance().ca_1;
				list.o(tmp$ret$0);
			} while (inductionVariable < size);
			return _this__u8e3s4.l8(list);
		}
		function hideHand($this, _this__u8e3s4) {
			var size = _this__u8e3s4.m7_1.j();
			var list = ArrayList_init_$Create$_0(size);
			var inductionVariable = 0;
			if (inductionVariable < size) do {
				inductionVariable = inductionVariable + 1 | 0;
				var tmp$ret$0 = Redact_getInstance().ca_1;
				list.o(tmp$ret$0);
			} while (inductionVariable < size);
			return _this__u8e3s4.l8(VOID, list);
		}
		function Redact$state$lambda($own) {
			return function(it) {
				return $own;
			};
		}
		function Redact$state$lambda_0($foe) {
			return function(it) {
				return $foe;
			};
		}
		function Redact() {
			Redact_instance = this;
			this.ca_1 = Letter_F_getInstance();
		}
		protoOf(Redact).da = function(state, viewer) {
			var own = hideDeck(this, state.p7(viewer));
			var foe = hideHand(this, hideDeck(this, state.p7(viewer.b8())));
			var tmp0_safe_receiver = state.i7_1;
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else tmp = tmp0_safe_receiver.e8_1.equals(viewer) ? tmp0_safe_receiver : tmp0_safe_receiver.v8(VOID, VOID, emptyList());
			var pending = tmp;
			var tmp_0 = state.q7(viewer, Redact$state$lambda(own));
			var tmp_1 = viewer.b8();
			return tmp_0.q7(tmp_1, Redact$state$lambda_0(foe)).w7(VOID, VOID, VOID, VOID, VOID, VOID, VOID, pending);
		};
		protoOf(Redact).ga = function(events, viewer) {
			var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(events, 10));
			var _iterator__ex2g4s = events.e();
			while (_iterator__ex2g4s.f()) {
				var item = _iterator__ex2g4s.g();
				var tmp$ret$0 = redactEvent(Redact_getInstance(), item, viewer);
				destination.o(tmp$ret$0);
			}
			return destination;
		};
		var Redact_instance;
		function Redact_getInstance() {
			if (Redact_instance == null) new Redact();
			return Redact_instance;
		}
		var Seat_A_instance;
		var Seat_B_instance;
		function Companion_1() {}
		protoOf(Companion_1).ja = function(side) {
			return side.equals(Side_YOU_getInstance()) ? Seat_A_getInstance() : Seat_B_getInstance();
		};
		protoOf(Companion_1).na = function(raw) {
			var tmp0 = get_entries_0();
			var tmp$ret$1;
			$l$block: {
				var _iterator__ex2g4s = tmp0.e();
				while (_iterator__ex2g4s.f()) {
					var element = _iterator__ex2g4s.g();
					if (element.u_1 === raw) {
						tmp$ret$1 = element;
						break $l$block;
					}
				}
				tmp$ret$1 = null;
			}
			return tmp$ret$1;
		};
		var Companion_instance_2;
		function values_0() {
			return [Seat_A_getInstance(), Seat_B_getInstance()];
		}
		function get_entries_0() {
			if ($ENTRIES_0 == null) $ENTRIES_0 = enumEntries(values_0());
			return $ENTRIES_0;
		}
		var Seat_entriesInitialized;
		function Seat_initEntries() {
			if (Seat_entriesInitialized) return Unit_instance;
			Seat_entriesInitialized = true;
			Seat_A_instance = new Seat("A", 0);
			Seat_B_instance = new Seat("B", 1);
		}
		var $ENTRIES_0;
		function Seat(name, ordinal) {
			Enum.call(this, name, ordinal);
		}
		protoOf(Seat).y9 = function() {
			return this.equals(Seat_A_getInstance()) ? Side_YOU_getInstance() : Side_AI_getInstance();
		};
		function Seat_A_getInstance() {
			Seat_initEntries();
			return Seat_A_instance;
		}
		function Seat_B_getInstance() {
			Seat_initEntries();
			return Seat_B_instance;
		}
		function encodeSide($this, side) {
			return joinToString(listOf([
				side.l7_1,
				side.m7_1,
				side.n7_1,
				side.o7_1
			]), ";", VOID, VOID, VOID, VOID, StateCodec$encodeSide$lambda);
		}
		function decodeSide($this, line) {
			var piles = split(line, charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(piles.j() >= 4)) throw IllegalArgumentException_init_$Create$(toString("у стороны должно быть четыре стопки"));
			var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(piles, 10));
			var _iterator__ex2g4s = piles.e();
			while (_iterator__ex2g4s.f()) {
				var tmp$ret$2 = decodePile($this, _iterator__ex2g4s.g());
				destination.o(tmp$ret$2);
			}
			var decoded = destination;
			return new SideState(decoded.i(0), decoded.i(1), decoded.i(2), decoded.i(3));
		}
		function decodePile($this, pile) {
			var tmp;
			if (charSequenceLength(pile) === 0) tmp = emptyList();
			else {
				var this_0 = split(pile, charArrayOf([_Char___init__impl__6a9atx(44)]));
				var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
				var _iterator__ex2g4s = this_0.e();
				while (_iterator__ex2g4s.f()) {
					var tmp$ret$1 = valueOf(_iterator__ex2g4s.g());
					destination.o(tmp$ret$1);
				}
				tmp = destination;
			}
			return tmp;
		}
		function encodePending($this, pending) {
			if (pending == null) return "";
			var options = joinToString(pending.g8_1, ",", VOID, VOID, VOID, VOID, StateCodec$encodePending$lambda);
			return pending.e8_1.toString() + ";" + pending.f8_1.toString() + ";" + options;
		}
		function decodePending($this, line) {
			if (charSequenceLength(line) === 0) return null;
			var parts = split(line, charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(parts.j() >= 3)) throw IllegalArgumentException_init_$Create$(toString("испорченная строка выбора"));
			var tmp0 = split(parts.i(2), charArrayOf([_Char___init__impl__6a9atx(44)]));
			var destination = ArrayList_init_$Create$();
			var _iterator__ex2g4s = tmp0.e();
			while (_iterator__ex2g4s.f()) {
				var element = _iterator__ex2g4s.g();
				if (charSequenceLength(element) > 0) destination.o(element);
			}
			var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
			var _iterator__ex2g4s_0 = destination.e();
			while (_iterator__ex2g4s_0.f()) {
				var _destruct__k2r9zo = split(_iterator__ex2g4s_0.g(), charArrayOf([_Char___init__impl__6a9atx(58)]));
				var index = _destruct__k2r9zo.i(0);
				var letter = _destruct__k2r9zo.i(1);
				var tmp$ret$9 = new ChoiceOption(toInt(index), valueOf(letter));
				destination_0.o(tmp$ret$9);
			}
			var options = destination_0;
			return new PendingChoice(valueOf_0(parts.i(0)), valueOf_2(parts.i(1)), options);
		}
		function encodeOutcome($this, outcome) {
			return outcome == null ? "" : outcome.w8_1.toString() + ";" + outcome.x8_1.toString();
		}
		function decodeOutcome($this, line) {
			if (charSequenceLength(line) === 0) return null;
			var parts = split(line, charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(parts.j() >= 2)) throw IllegalArgumentException_init_$Create$(toString("испорченная строка исхода"));
			return new Outcome(valueOf_0(parts.i(0)), valueOf_3(parts.i(1)));
		}
		function StateCodec$encodeSide$lambda(pile) {
			return joinToString(pile, ",", VOID, VOID, VOID, VOID, StateCodec$encodeSide$lambda$lambda);
		}
		function StateCodec$encodeSide$lambda$lambda(it) {
			return it.u_1;
		}
		function StateCodec$encodePending$lambda(it) {
			return "" + it.h8_1 + ":" + it.i8_1.toString();
		}
		function StateCodec() {
			this.s9_1 = 2;
			this.t9_1 = 8;
		}
		protoOf(StateCodec).u9 = function(state) {
			var this_0 = StringBuilder_init_$Create$();
			this_0.i2(2).f2(_Char___init__impl__6a9atx(10));
			this_0.j2(encodeSide(StateCodec_instance, state.b7_1)).f2(_Char___init__impl__6a9atx(10));
			this_0.j2(encodeSide(StateCodec_instance, state.c7_1)).f2(_Char___init__impl__6a9atx(10));
			this_0.g2(state.d7_1).f2(_Char___init__impl__6a9atx(59)).g2(state.e7_1).f2(_Char___init__impl__6a9atx(59)).h2(state.f7_1).f2(_Char___init__impl__6a9atx(59)).i2(state.k7_1).f2(_Char___init__impl__6a9atx(10));
			var tmp0_elvis_lhs = state.g7_1.r7_1;
			var tmp = this_0.g2(tmp0_elvis_lhs == null ? "" : tmp0_elvis_lhs).f2(_Char___init__impl__6a9atx(59));
			var tmp1_elvis_lhs = state.g7_1.s7_1;
			tmp.g2(tmp1_elvis_lhs == null ? "" : tmp1_elvis_lhs).f2(_Char___init__impl__6a9atx(59)).i2(state.g7_1.t7_1).f2(_Char___init__impl__6a9atx(59)).i2(state.g7_1.u7_1).f2(_Char___init__impl__6a9atx(10));
			this_0.g2(state.h7_1).f2(_Char___init__impl__6a9atx(10));
			this_0.j2(encodePending(StateCodec_instance, state.i7_1)).f2(_Char___init__impl__6a9atx(10));
			this_0.j2(encodeOutcome(StateCodec_instance, state.j7_1));
			return this_0.toString();
		};
		protoOf(StateCodec).d9 = function(raw) {
			return this.oa(split(raw, charArrayOf([_Char___init__impl__6a9atx(10)])));
		};
		protoOf(StateCodec).e9 = function(raw) {
			var tmp;
			try {
				tmp = _Result___init__impl__xyqfz8(this.d9(raw));
			} catch ($p) {
				var tmp_0;
				if ($p instanceof Error) tmp_0 = _Result___init__impl__xyqfz8(createFailure($p));
				else throw $p;
				tmp = tmp_0;
			}
			var this_0 = tmp;
			var tmp_1;
			if (_Result___get_isFailure__impl__jpiriv(this_0)) tmp_1 = null;
			else {
				var tmp_2 = _Result___get_value__impl__bjfvqg(this_0);
				tmp_1 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
			}
			return tmp_1;
		};
		protoOf(StateCodec).oa = function(lines) {
			if (!(lines.j() >= 8)) throw IllegalArgumentException_init_$Create$(toString("состояние занимает 8 строк, дано " + lines.j()));
			if (!(toIntOrNull(lines.i(0)) === 2)) throw IllegalArgumentException_init_$Create$(toString("чужая версия состояния: " + lines.i(0)));
			var head = split(lines.i(3), charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(head.j() >= 4)) throw IllegalArgumentException_init_$Create$(toString("испорченная строка хода"));
			var traps = split(lines.i(4), charArrayOf([_Char___init__impl__6a9atx(59)]));
			if (!(traps.j() >= 4)) throw IllegalArgumentException_init_$Create$(toString("испорченная строка ловушек"));
			var tmp2_you = decodeSide(this, lines.i(1));
			var tmp3_ai = decodeSide(this, lines.i(2));
			var tmp4_turn = valueOf_0(head.i(0));
			var tmp5_firstPlayer = valueOf_0(head.i(1));
			var tmp6_firstTurnDone = toBooleanStrict(head.i(2));
			var tmp7_turnNumber = toInt(head.i(3));
			var this_0 = traps.i(0);
			var tmp;
			if (charSequenceLength(this_0) > 0) tmp = this_0;
			else tmp = null;
			var tmp0_safe_receiver = tmp;
			var tmp_0;
			if (tmp0_safe_receiver == null) tmp_0 = null;
			else tmp_0 = valueOf(tmp0_safe_receiver);
			var tmp_1 = tmp_0;
			var this_1 = traps.i(1);
			var tmp_2;
			if (charSequenceLength(this_1) > 0) tmp_2 = this_1;
			else tmp_2 = null;
			var tmp1_safe_receiver = tmp_2;
			var tmp_3;
			if (tmp1_safe_receiver == null) tmp_3 = null;
			else tmp_3 = valueOf(tmp1_safe_receiver);
			return new GameState(tmp2_you, tmp3_ai, tmp4_turn, tmp5_firstPlayer, tmp6_firstTurnDone, new Traps(tmp_1, tmp_3, toInt(traps.i(2)), toInt(traps.i(3))), valueOf_1(lines.i(5)), decodePending(this, lines.i(6)), decodeOutcome(this, lines.i(7)), tmp7_turnNumber);
		};
		var StateCodec_instance;
		function MatchFacade() {}
		protoOf(MatchFacade).newMatch = function(seed) {
			return toJs(MatchService_getInstance().q9(seed));
		};
		protoOf(MatchFacade).apply = function(state, seat, command, seed) {
			var tmp0_elvis_lhs = Companion_instance_2.na(seat);
			var tmp;
			if (tmp0_elvis_lhs == null) return new JsMatchResult(false, "BAD_SEAT", "", "");
			else tmp = tmp0_elvis_lhs;
			var parsed = tmp;
			return toJs(MatchService_getInstance().v9(state, parsed, command, seed));
		};
		protoOf(MatchFacade).finish = function(state, winner, reason) {
			var tmp0_elvis_lhs = Companion_instance_2.na(winner);
			var tmp;
			if (tmp0_elvis_lhs == null) return new JsMatchResult(false, "BAD_SEAT", "", "");
			else tmp = tmp0_elvis_lhs;
			var seat = tmp;
			var tmp_0;
			try {
				tmp_0 = _Result___init__impl__xyqfz8(valueOf_3(reason));
			} catch ($p) {
				var tmp_1;
				if ($p instanceof Error) tmp_1 = _Result___init__impl__xyqfz8(createFailure($p));
				else throw $p;
				tmp_0 = tmp_1;
			}
			var this_0 = tmp_0;
			var tmp_2;
			if (_Result___get_isFailure__impl__jpiriv(this_0)) tmp_2 = null;
			else {
				var tmp_3 = _Result___get_value__impl__bjfvqg(this_0);
				tmp_2 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
			}
			var tmp1_elvis_lhs = tmp_2;
			var tmp_4;
			if (tmp1_elvis_lhs == null) return new JsMatchResult(false, "BAD_REASON", "", "");
			else tmp_4 = tmp1_elvis_lhs;
			var cause = tmp_4;
			return toJs(MatchService_getInstance().z9(state, seat, cause));
		};
		protoOf(MatchFacade).viewFor = function(state, seat) {
			var tmp0_safe_receiver = Companion_instance_2.na(seat);
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else tmp = MatchService_getInstance().aa(state, tmp0_safe_receiver);
			return tmp;
		};
		protoOf(MatchFacade).eventsFor = function(events, seat) {
			var tmp0_safe_receiver = Companion_instance_2.na(seat);
			var tmp;
			if (tmp0_safe_receiver == null) tmp = null;
			else tmp = MatchService_getInstance().ea(events, tmp0_safe_receiver);
			return tmp;
		};
		protoOf(MatchFacade).isOver = function(state) {
			return MatchService_getInstance().ha(state);
		};
		protoOf(MatchFacade).winnerSeat = function(state) {
			var tmp0_safe_receiver = MatchService_getInstance().ia(state);
			return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u_1;
		};
		protoOf(MatchFacade).actingSeat = function(state) {
			var tmp0_safe_receiver = MatchService_getInstance().ka(state);
			return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u_1;
		};
		var MatchFacade_instance;
		function MatchFacade_getInstance() {
			return MatchFacade_instance;
		}
		function JsMatchResult(ok, error, state, events) {
			this.ok = ok;
			this.error = error;
			this.state = state;
			this.events = events;
		}
		protoOf(JsMatchResult).pa = function() {
			return this.ok;
		};
		protoOf(JsMatchResult).qa = function() {
			return this.error;
		};
		protoOf(JsMatchResult).ra = function() {
			return this.state;
		};
		protoOf(JsMatchResult).sa = function() {
			return this.events;
		};
		function toJs(_this__u8e3s4) {
			var tmp0_safe_receiver = _this__u8e3s4.l9_1;
			return new JsMatchResult(_this__u8e3s4.k9_1, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u_1, _this__u8e3s4.m9_1, _this__u8e3s4.n9_1);
		}
		CommandCodec_instance = new CommandCodec();
		EventCodec_instance = new EventCodec();
		Companion_instance_1 = new Companion_0();
		Mirror_instance = new Mirror();
		Companion_instance_2 = new Companion_1();
		StateCodec_instance = new StateCodec();
		MatchFacade_instance = new MatchFacade();
		function $jsExportAll$(_) {
			var $com = _.com || (_.com = {});
			var $com$first = $com.first || ($com.first = {});
			var $com$first$game = $com$first.game || ($com$first.game = {});
			var $com$first$game$domain = $com$first$game.domain || ($com$first$game.domain = {});
			var $com$first$game$domain$js = $com$first$game$domain.js || ($com$first$game$domain.js = {});
			defineProp($com$first$game$domain$js, "MatchFacade", MatchFacade_getInstance, VOID, true);
			$com$first$game$domain$js.JsMatchResult = JsMatchResult;
		}
		$jsExportAll$(_);
		return _;
	});
}));
export default require_first_game_rules();
