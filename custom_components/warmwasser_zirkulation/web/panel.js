// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => S(e) === "[object Map]", p = (e) => S(e) === "[object Set]", m = (e) => S(e) === "[object Date]", h = (e) => S(e) === "[object RegExp]", g = (e) => typeof e == "function", _ = (e) => typeof e == "string", v = (e) => typeof e == "symbol", y = (e) => typeof e == "object" && !!e, b = (e) => (y(e) || g(e)) && g(e.then) && g(e.catch), x = Object.prototype.toString, S = (e) => x.call(e), C = (e) => S(e).slice(8, -1), ee = (e) => S(e) === "[object Object]", te = (e) => _(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ne = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), re = 1e4, ie = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > re && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ae = /-\w/g, w = /* @__PURE__ */ ie((e) => e.replace(ae, (e) => e.slice(1).toUpperCase())), oe = /\B([A-Z])/g, se = /* @__PURE__ */ ie((e) => e.replace(oe, "-$1").toLowerCase()), ce = /* @__PURE__ */ ie((e) => e.charAt(0).toUpperCase() + e.slice(1)), le = /* @__PURE__ */ ie((e) => e ? `on${ce(e)}` : ""), T = (e, t) => !Object.is(e, t), ue = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, de = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, fe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, pe, me = () => pe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function he(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = _(r) ? ve(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (_(e) || y(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, E = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ve(e) {
	let t = {};
	return e.replace(E, (e) => e.startsWith("/*") ? "" : e).split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function D(e) {
	let t = "";
	if (_(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = D(e[n]);
		r && (t += r + " ");
	}
	else if (y(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ye = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", be = /* @__PURE__ */ e(ye);
ye + "";
function xe(e) {
	return !!e || e === "";
}
function Se(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ee(e[i], t[i], n);
	return r;
}
function Ce(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ee(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function we(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ce(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ee(e[r], t[r], n)) return !1;
	}
	return Oe(e) === Oe(t);
}
function Te(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ee(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = v(e), i = v(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Te(e, t, n, Se) : !1 : (r = y(e), i = y(t), r || i ? !r || !i ? !1 : Te(e, t, n, we) : String(e) === String(t))));
}
function De(e, t) {
	return e.findIndex((e) => Ee(e, t));
}
function Oe(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? S(e) : String(e);
}
var ke = (e) => !!(e && e.__v_isRef === !0), O = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? ke(e) ? O(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => ke(t) ? Ae(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : v(t) ? je(t) : y(t) && !d(t) && !ee(t) ? String(t) : t, je = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, k, Me = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && k && (k.active ? (this.parent = k, this.index = (k.scopes || (k.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = k;
			try {
				return k = this, e();
			} finally {
				k = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = k, k = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (k === this) k = this.prevScope;
			else {
				let e = k;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ne() {
	return k;
}
var A, Pe = /* @__PURE__ */ new WeakSet(), Fe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, k && (k.active ? k.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Pe.has(this) && (Pe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ze(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Qe(this), He(this);
		let e = A, t = Je;
		A = this, Je = !0;
		try {
			return this.fn();
		} finally {
			Ue(this), A = e, Je = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ke(e);
			this.deps = this.depsTail = void 0, Qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Pe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		We(this) && this.run();
	}
	get dirty() {
		return We(this);
	}
}, Ie = 0, Le, Re;
function ze(e, t = !1) {
	e.flags |= 8, t ? (e.next = Re, Re = e) : (e.next = Le, Le = e);
}
function Be() {
	Ie++;
}
function Ve() {
	if (--Ie > 0) return;
	if (Re) {
		let e = Re;
		for (Re = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Le;) {
		let t = Le;
		for (Le = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function He(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ue(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ke(r), qe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function We(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ge(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ge(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === $e) || (e.globalVersion = $e, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !We(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = A, r = Je;
	A = e, Je = !0;
	try {
		He(e);
		let n = e.fn(e._value);
		(t.version === 0 || T(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		A = n, Je = r, Ue(e), e.flags &= -3;
	}
}
function Ke(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ke(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function qe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Je = !0, Ye = [];
function Xe() {
	Ye.push(Je), Je = !1;
}
function Ze() {
	let e = Ye.pop();
	Je = e === void 0 || e;
}
function Qe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = A;
		A = void 0;
		try {
			t();
		} finally {
			A = e;
		}
	}
}
var $e = 0, et = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, tt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!A || !Je || A === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== A) t = this.activeLink = new et(A, this), A.deps ? (t.prevDep = A.depsTail, A.depsTail.nextDep = t, A.depsTail = t) : A.deps = A.depsTail = t, nt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = A.depsTail, t.nextDep = void 0, A.depsTail.nextDep = t, A.depsTail = t, A.deps === t && (A.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, $e++, this.notify(e);
	}
	notify(e) {
		Be();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ve();
		}
	}
};
function nt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) nt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var rt = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ Symbol(""), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol("");
function j(e, t, n) {
	if (Je && A) {
		let t = rt.get(e);
		t || rt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new tt()), r.map = t, r.key = n), r.track();
	}
}
function st(e, t, n, r, i, a) {
	let o = rt.get(e);
	if (!o) {
		$e++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Be(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && te(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ot || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ot)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(it)), f(e) && s(o.get(at)));
				break;
			case "delete":
				i || (s(o.get(it)), f(e) && s(o.get(at)));
				break;
			case "set": f(e) && s(o.get(it));
		}
	}
	Ve();
}
function ct(e) {
	let t = /* @__PURE__ */ M(e);
	return t === e || (j(t, "iterate", ot), /* @__PURE__ */ Jt(e)) ? t : /* @__PURE__ */ qt(e) ? /* @__PURE__ */ Kt(e) ? t.map((e) => Qt(Zt(e))) : t.map(Qt) : t.map(Zt);
}
function lt(e) {
	return j(e = /* @__PURE__ */ M(e), "iterate", ot), e;
}
function ut(e, t) {
	return /* @__PURE__ */ qt(e) ? Qt(/* @__PURE__ */ Kt(e) ? Zt(t) : t) : Zt(t);
}
var dt = {
	__proto__: null,
	[Symbol.iterator]() {
		return ft(this, Symbol.iterator, (e) => ut(this, e));
	},
	concat(...e) {
		return ct(this).concat(...e.map((e) => d(e) ? ct(e) : e));
	},
	entries() {
		return ft(this, "entries", (e) => (e[1] = ut(this, e[1]), e));
	},
	every(e, t) {
		return ht(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ht(this, "filter", e, t, (e) => e.map((e) => ut(this, e)), arguments);
	},
	find(e, t) {
		return ht(this, "find", e, t, (e) => ut(this, e), arguments);
	},
	findIndex(e, t) {
		return ht(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ht(this, "findLast", e, t, (e) => ut(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ht(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ht(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _t(this, "includes", e);
	},
	indexOf(...e) {
		return _t(this, "indexOf", e);
	},
	join(e) {
		return ct(this).join(e);
	},
	lastIndexOf(...e) {
		return _t(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ht(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return vt(this, "pop");
	},
	push(...e) {
		return vt(this, "push", e);
	},
	reduce(e, ...t) {
		return gt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gt(this, "reduceRight", e, t);
	},
	shift() {
		return vt(this, "shift");
	},
	some(e, t) {
		return ht(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return vt(this, "splice", e);
	},
	toReversed() {
		return ct(this).toReversed();
	},
	toSorted(e) {
		return ct(this).toSorted(e);
	},
	toSpliced(...e) {
		return ct(this).toSpliced(...e);
	},
	unshift(...e) {
		return vt(this, "unshift", e);
	},
	values() {
		return ft(this, "values", (e) => ut(this, e));
	}
};
function ft(e, t, n) {
	let r = lt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Jt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => pt(a.next(), n), i !== mt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => pt(a._next(), n);
	}
	return a;
}
function pt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var mt = Array.prototype;
function ht(e, t, n, r, i, a) {
	let o = lt(e), s = o !== e && !/* @__PURE__ */ Jt(e), c = o[t];
	if (c !== mt[t]) {
		let t = c.apply(e, a);
		return s ? Zt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ut(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function gt(e, t, n, r) {
	let i = lt(e), a = i !== e && !/* @__PURE__ */ Jt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ut(e, t)), n.call(this, t, ut(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ut(e, c) : c;
}
function _t(e, t, n) {
	let r = /* @__PURE__ */ M(e);
	j(r, "iterate", ot);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Yt(n[0]) ? (n[0] = /* @__PURE__ */ M(n[0]), r[t](...n)) : i;
}
function vt(e, t, n = []) {
	Xe(), Be();
	let r = (/* @__PURE__ */ M(e))[t].apply(e, n);
	return Ve(), Ze(), r;
}
var yt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), bt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function xt(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ M(this);
	return j(t, "has", e), t.hasOwnProperty(e);
}
var St = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Bt : zt : i ? Rt : Lt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = dt[t])) return e;
			if (t === "hasOwnProperty") return xt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ N(e) ? e : n);
		if ((v(t) ? bt.has(t) : yt(t)) || (r || j(e, "get", t), i)) return o;
		if (/* @__PURE__ */ N(o)) {
			let e = a && te(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Wt(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Wt(o) : /* @__PURE__ */ Ht(o) : o;
	}
}, Ct = class extends St {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && te(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ qt(i);
			if (!/* @__PURE__ */ Jt(n) && !/* @__PURE__ */ qt(n) && (i = /* @__PURE__ */ M(i), n = /* @__PURE__ */ M(n)), !a && /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ N(e) ? e : r);
		return e === /* @__PURE__ */ M(r) && s && (o ? T(n, i) && st(e, "set", t, n, i) : st(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && st(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return v(t) && bt.has(t) || j(e, "has", t), n;
	}
	ownKeys(e) {
		return j(e, "iterate", d(e) ? "length" : it), Reflect.ownKeys(e);
	}
}, wt = class extends St {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new wt(), Dt = /* @__PURE__ */ new Ct(!0), Ot = (e) => e, kt = (e) => Reflect.getPrototypeOf(e);
function At(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ M(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ot : t ? Qt : Zt;
		return !t && j(a, "iterate", l ? at : it), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function jt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Mt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ M(r), a = /* @__PURE__ */ M(n);
			e || (T(n, a) && j(i, "get", n), j(i, "get", a));
			let { has: o } = kt(i), s = t ? Ot : e ? Qt : Zt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && j(/* @__PURE__ */ M(t), "iterate", it), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ M(n), i = /* @__PURE__ */ M(t);
			return e || (T(t, i) && j(r, "has", t), j(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ M(a), s = t ? Ot : e ? Qt : Zt;
			return !e && j(o, "iterate", it), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: jt("add"),
		set: jt("set"),
		delete: jt("delete"),
		clear: jt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ M(this), r = kt(n), i = /* @__PURE__ */ M(e), a = !t && !/* @__PURE__ */ Jt(e) && !/* @__PURE__ */ qt(e) ? i : e;
			return r.has.call(n, a) || T(e, a) && r.has.call(n, e) || T(i, a) && r.has.call(n, i) || (n.add(a), st(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Jt(n) || /* @__PURE__ */ qt(n) || (n = /* @__PURE__ */ M(n));
			let r = /* @__PURE__ */ M(this), { has: i, get: a } = kt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ M(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? T(n, s) && st(r, "set", e, n, s) : st(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ M(this), { has: n, get: r } = kt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ M(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && st(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ M(this), t = e.size !== 0, n = e.clear();
			return t && st(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = At(r, e, t);
	}), n;
}
function Nt(e, t) {
	let n = Mt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Pt = { get: /* @__PURE__ */ Nt(!1, !1) }, Ft = { get: /* @__PURE__ */ Nt(!1, !0) }, It = { get: /* @__PURE__ */ Nt(!0, !1) }, Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return /* @__PURE__ */ qt(e) ? e : Gt(e, !1, Tt, Pt, Lt);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return Gt(e, !1, Dt, Ft, Rt);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return Gt(e, !0, Et, It, zt);
}
function Gt(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Vt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return /* @__PURE__ */ qt(e) ? /* @__PURE__ */ Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function M(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ M(t) : e;
}
function Xt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && de(e, "__v_skip", !0), e;
}
var Zt = (e) => y(e) ? /* @__PURE__ */ Ht(e) : e, Qt = (e) => y(e) ? /* @__PURE__ */ Wt(e) : e;
// @__NO_SIDE_EFFECTS__
function N(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	return en(e, !1);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return en(e, !0);
}
function en(e, t) {
	return /* @__PURE__ */ N(e) ? e : new tn(e, t);
}
var tn = class {
	constructor(e, t) {
		this.dep = new tt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ M(e), this._value = t ? e : Zt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Jt(e) || /* @__PURE__ */ qt(e);
		e = n ? e : /* @__PURE__ */ M(e), T(e, t) && (this._rawValue = e, this._value = n ? e : Zt(e), this.dep.trigger());
	}
};
function F(e) {
	return /* @__PURE__ */ N(e) ? e.value : e;
}
var nn = {
	get: (e, t, n) => t === "__v_raw" ? e : F(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function rn(e) {
	return /* @__PURE__ */ Kt(e) ? e : new Proxy(e, nn);
}
var an = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new tt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = $e - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && A !== this) return ze(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ge(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function on(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new an(r, i, n);
}
var sn = {}, cn = /* @__PURE__ */ new WeakMap(), ln = void 0;
function un(e, t = !1, n = ln) {
	if (n) {
		let t = cn.get(n);
		t || cn.set(n, t = []), t.push(e);
	}
}
function dn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Jt(e) || o === !1 || o === 0 ? fn(e, 1) : fn(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ N(e) ? (h = () => e.value, y = /* @__PURE__ */ Jt(e)) : /* @__PURE__ */ Kt(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Kt(e) || /* @__PURE__ */ Jt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ N(e)) return e.value;
		if (/* @__PURE__ */ Kt(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Xe();
			try {
				_();
			} finally {
				Ze();
			}
		}
		let t = ln;
		ln = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			ln = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? 1e400 : o;
		h = () => fn(e(), t);
	}
	let x = Ne(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(sn) : sn, ee = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => T(e, C[t])) : T(t, C))) {
					let e = ln;
					Xe();
					try {
						_ && _(), ln = m;
						let e = [
							t,
							C === sn ? void 0 : b && C[0] === sn ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						ln = e, Ze();
					}
				}
			} else m.run();
		}
	};
	return u && u(ee), m = new Fe(h), m.scheduler = l ? () => l(ee, !1) : ee, v = (e) => un(e, !1, m), _ = m.onStop = () => {
		let e = cn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			cn.delete(m);
		}
	}, n ? a ? ee(!0) : C = m.run() : l ? l(ee.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function fn(e, t = 1e400, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ N(e)) fn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) fn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		fn(e, t, n);
	});
	else if (ee(e)) {
		for (let r in e) fn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && fn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function pn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		hn(e, t, n);
	}
}
function mn(e, t, n, r) {
	if (g(e)) {
		let i = pn(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			hn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(mn(e[a], t, n, r));
		return i;
	}
}
function hn(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			Xe(), pn(s, null, 10, [
				e,
				i,
				o
			]), Ze();
			return;
		}
	}
	gn(e, r, o, i, c);
}
function gn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var I = [], _n = -1, vn = [], yn = null, bn = 0, xn = /* @__PURE__ */ Promise.resolve(), Sn = null;
function Cn(e) {
	let t = Sn || xn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function wn(e) {
	let t = _n + 1, n = I.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = I[r], a = Mn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Tn(e) {
	if (!(e.flags & 1)) {
		let t = Mn(e), n = I[I.length - 1];
		!n || !(e.flags & 2) && t >= Mn(n) ? I.push(e) : I.splice(wn(t), 0, e), e.flags |= 1, En();
	}
}
function En() {
	Sn ||= xn.then(Nn);
}
function Dn(e) {
	if (!d(e)) yn && e.id === -1 ? yn.splice(bn + 1, 0, e) : e.flags & 1 || (vn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) vn.push(e[t]);
	En();
}
function On(e, t, n, r = _n + 1) {
	for (; r < I.length; r++) {
		let n = I[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			I.splice(r, 1), r = e ? r - 1 : _n, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function kn(e, t, n = 0) {
	if (vn.length) {
		let e = vn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < vn.length; i++) {
				let a = vn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? vn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Mn(e) - Mn(t));
		if (vn.length = r, yn) {
			for (let e = 0; e < i.length; e++) yn.push(i[e]);
			return;
		}
		for (yn = i, bn = 0; bn < yn.length; bn++) {
			let e = yn[bn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		yn = null, bn = 0;
	}
}
var An = !1;
function jn(e, t) {
	if (An) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(vn);
	e(), An = !0;
	try {
		On(void 0, t), kn(void 0, n, t);
	} finally {
		An = !1;
	}
}
var Mn = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Nn(e) {
	try {
		for (_n = 0; _n < I.length; _n++) {
			let e = I[_n];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), pn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; _n < I.length; _n++) {
			let e = I[_n];
			e && (e.flags &= -2);
		}
		_n = -1, I.length = 0, kn(e), Sn = null, (I.length || vn.length) && Nn(e);
	}
}
var L = null, Pn = null;
function Fn(e) {
	let t = L;
	return L = e, Pn = e && e.type.__scopeId || null, t;
}
function In(e, t = L, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Mi(-1);
		let i = Fn(t), a = ki.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = ki.length; e > a; e--) Ai();
			Fn(i), r._d && Mi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function R(e, n) {
	if (L === null) return e;
	let r = da(L), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && fn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Ln(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (Xe(), mn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Ze());
	}
}
function Rn(e, t) {
	if (X) {
		let n = X.provides, r = X.parent && X.parent.provides;
		r === n && (n = X.provides = Object.create(r)), n[e] = t;
	}
}
function zn(e, t, n = !1) {
	let r = Zi();
	if (r || Lr) {
		let i = Lr ? Lr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var Bn = /* @__PURE__ */ Symbol.for("v-scx"), Vn = () => zn(Bn);
function Hn(e, t, n) {
	return Un(e, t, n);
}
function Un(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (ra) {
		if (c === "sync") {
			let e = Vn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = X;
	u.call = (e, t, n) => mn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, V(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Tn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = dn(e, n, u);
	return ra && (f ? f.push(h) : d && h()), h;
}
var Wn = /* @__PURE__ */ new WeakMap(), Gn = /* @__PURE__ */ Symbol("_vte"), Kn = (e) => e.__isTeleport, qn = (e) => e && (e.disabled || e.disabled === ""), Jn = (e) => e && (e.defer || e.defer === ""), Yn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Xn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Zn = (e, t) => {
	let n = e && e.to;
	return _(n) ? t ? t(n) : null : n;
}, Qn = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = qn(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = qn(e.props), r = e.target = Zn(e.props, m), a = rr(r, e, h, p);
			r && (o !== "svg" && Yn(r) ? o = "svg" : o !== "mathml" && Xn(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), nr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Wn.get(e) === t) {
					if (Wn.delete(e), qn(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), nr(e, !0);
					}
					x(e);
				}
			};
			Wn.set(e, t), V(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Jn(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), nr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Wn.get(e);
			if (u) {
				u.flags |= 8, Wn.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = qn(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Yn(p) ? o = "svg" : (o === "mathml" || Xn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), vi(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : $n(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = Zn(t.props, m);
				e && (t.target = e, $n(t, e, null, l, 0));
			} else g && $n(t, p, h, l, 1);
			nr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = qn(f), m = a || !p, h = Wn.get(e);
		if (h && (h.flags |= 8, Wn.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: $n,
	hydrate: er
};
function $n(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Wn.has(e) && (!d || qn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function er(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Zn(t.props, c), h = qn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (f(m, c), p(e, t), t.targetAnchor || rr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || rr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), nr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var tr = Qn;
function nr(e, t) {
	let n = e.ctx;
	n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function rr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Gn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var ir = /* @__PURE__ */ Symbol("_leaveCb");
function ar(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Di) {
			t = n;
			break;
		}
	}
	return t;
}
function or(e) {
	if (!hr(e)) return Kn(e.type) && e.children ? ar(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function sr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		sr(Kn(n.type) && or(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && sr(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === H && d(e.children)) {
		let n = Ur(e.children, !1);
		n && sr(n, t);
	}
}
function cr(e) {
	if (e.component) return cr(e.component.subTree);
	if (e.type === H) {
		let t = d(e.children) && Ur(e.children, !1);
		return t ? cr(t) : void 0;
	}
	if (e.type !== Di) return e;
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
	return g(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function lr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ur(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var dr = /* @__PURE__ */ new WeakMap();
function fr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => fr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (mr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && fr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? da(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ M(v), b = v === t ? i : (e) => !ur(h, e) && u(y, e), x = (e, t) => !(t && ur(h, t));
	if (m != null && m !== p) {
		if (pr(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ N(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) pn(p, f, 12, [l, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ N(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : h[p] : x(p) || !e.k ? p.value : h[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) h[p] = [s], b(p) && (v[p] = h[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (h[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), dr.delete(e);
				};
				t.id = -1, dr.set(e, t), V(t, r);
			} else pr(e), i();
		}
	}
}
function pr(e) {
	let t = dr.get(e);
	t && (t.flags |= 8, dr.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
var mr = (e) => !!e.type.__asyncLoader, hr = (e) => e.type.__isKeepAlive, gr = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = Zi(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), V(() => {
				a.isDeactivated = !1, a.a && ue(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Ki(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = i.get(e.key == null ? e.type : e.key);
			if (!t || t.component !== e.component) return !1;
			let n = e.component;
			return xi(n.m), xi(n.a), l(e, f, null, 1, s), V(() => {
				n.da && ue(n.da);
				let t = e.props && e.props.onVnodeUnmounted;
				t && Ki(t, n.parent, e), n.isDeactivated = !0;
			}, s), !0;
		};
		function p(e) {
			vr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = fa(mr(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !Ii(t, o)) ? p(t) : o && (vr(o), t && vr(t)), i.delete(e), a.delete(e);
		}
		Hn(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => _r(e, t)), t && m((e) => !_r(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			if (g != null) {
				if (Ci(n.subTree.type)) {
					let e = () => {
						let e = yr(n.subTree);
						e.component && i.set(g, e);
					};
					n.subTree.suspense.pendingBranch ? V(e, n.subTree.suspense) : e();
				} else i.set(g, yr(n.subTree));
			}
		};
		return Sr(_), Cr(_), wr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = yr(t);
				if (e.type === i.type && e.key === i.key) {
					vr(i);
					let e = i.component.da;
					e && V(e, r);
				} else p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!Fi(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = yr(r);
			if (s.type === Di) return o = null, s;
			let c = s.type, l = fa(mr(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !_r(u, l)) || d && l && _r(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Vi(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && sr(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Ci(r.type) ? r : s;
		};
	}
};
function _r(e, t) {
	return d(e) ? e.some((e) => _r(e, t)) : _(e) ? e.split(",").includes(t) : h(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function vr(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function yr(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function br(e, t, n = X, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Xe();
			let i = ea(n), a = mn(t, n, e, r);
			return i(), Ze(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var xr = (e) => (t, n = X) => {
	ra && e !== "sp" || br(e, (...e) => t(...e), n);
}, Sr = xr("m"), Cr = xr("u"), wr = xr("bum"), Tr = "components", Er = /* @__PURE__ */ Symbol.for("v-ndc");
function Dr(e) {
	return _(e) ? Or(Tr, e, !1) || e : e || Er;
}
function Or(e, t, n = !0, r = !1) {
	let i = L || X;
	if (i) {
		let n = i.type;
		if (e === Tr) {
			let e = fa(n, !1);
			if (e && (e === t || e === w(t) || e === ce(w(t)))) return n;
		}
		let a = kr(i[e] || n[e], t) || kr(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function kr(e, t) {
	return e && (e[t] || e[w(t)] || e[ce(w(t))]);
}
function B(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ Kt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Jt(e), s = /* @__PURE__ */ qt(e), e = lt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Qt(Zt(e[n])) : Zt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (y(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var Ar = (e) => e ? na(e) ? da(e) : Ar(e.parent) : null, jr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Ar(e.parent),
	$root: (e) => Ar(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Tn(e.update);
	},
	$nextTick: (e) => e.n ||= Cn.bind(e.proxy),
	$watch: (e) => r
}), Mr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Nr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Mr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = jr[n], f, p;
		if (d) return n === "$attrs" && j(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return Mr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || Mr(t, s) || u(a, s) || u(r, s) || u(jr, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Pr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Fr = 0;
function Ir(e, t) {
	return function(n, r = null) {
		g(n) || (n = s({}, n)), r != null && !y(r) && (r = null);
		let i = Pr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Fr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ha,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && g(e.install) ? (a.add(e), e.install(l, ...t)) : g(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || q(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, da(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (mn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Lr;
				Lr = l;
				try {
					return e();
				} finally {
					Lr = t;
				}
			}
		};
		return l;
	};
}
var Lr = null, Rr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${se(t)}Modifiers`];
function zr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Rr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(fe)));
	let c, l = i[c = le(n)] || i[c = le(w(n))];
	!l && o && (l = i[c = le(se(n))]), l && mn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, mn(u, e, 6, a);
	}
}
function Br(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), y(e) && r.set(e, o), o) : (y(e) && r.set(e, null), null);
}
function Vr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, se(t)) || u(e, t));
}
function Hr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Fn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Hi(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Hi(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Wr(c);
		}
	} catch (t) {
		ki.length = 0, hn(t, e, 1), v = q(Di);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Gr(y, a)), b = Vi(b, y, !1, !0));
	}
	return n.dirs && (b = Vi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && sr(Kn(b.type) && or(b) || b, n.transition), v = b, Fn(_), v;
}
function Ur(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Fi(r)) {
			if (r.type !== Di || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Wr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Gr = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Kr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? qr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Jr(o, r, n) && !Vr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || qr(r, o, l) : !!o;
	return !1;
}
function qr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || Jr(t, e, a) && !Vr(n, a)) return !0;
	}
	return !1;
}
function Jr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !Ee(r, i) : r !== i;
}
function Yr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Xr = {}, Zr = () => Object.create(Xr), Qr = (e) => Object.getPrototypeOf(e) === Xr;
function $r(e, t, n, r = !1) {
	let i = {}, a = Zr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ti(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ut(i) : e.type.props ? i : a, e.attrs = a;
}
function ei(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ M(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Vr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = ni(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ti(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = se(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ni(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && st(e.attrs, "set", "");
}
function ti(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (ne(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Vr(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ M(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = ni(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function ni(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ea(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === se(n)) && (r = !0));
	}
	return r;
}
function ri(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return y(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		ii(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (ii(t)) {
			let n = c[e], r = l[t] = d(n) || g(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = g(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = g(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let p = [l, f];
	return y(e) && a.set(e, p), p;
}
function ii(e) {
	return e[0] !== "$" && !ne(e);
}
var ai = (e) => e === "_" || e === "_ctx" || e === "$stable", oi = (e) => d(e) ? e.map(Hi) : [Hi(e)], si = (e, t, n) => {
	if (t._n) return t;
	let r = In((...e) => oi(t(...e)), n);
	return r._c = !1, r;
}, ci = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ai(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = si(n, i, r);
		else if (i != null) {
			let e = oi(i);
			t[n] = () => e;
		}
	}
}, li = (e, t) => {
	let n = oi(t);
	e.slots.default = () => n;
}, ui = (e, t, n) => {
	for (let r in t) (n || !ai(r)) && (e[r] = t[r]);
}, di = (e, t, n) => {
	let r = e.slots = Zr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ui(r, t, n), n && de(r, "_", e, !0)) : ci(t, r);
	} else t && li(e, t);
}, fi = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : ui(a, n, r) : (o = !n.$stable, ci(n, a)), s = n;
	} else n && (li(e, n), s = { default: 1 });
	if (o) for (let e in a) !ai(e) && s[e] == null && delete a[e];
}, V = Ti;
function pi(e) {
	return mi(e);
}
function mi(e, i) {
	let a = me();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Ii(e, t) && (i = xe(e), E(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Ei:
				y(e, t, r, i);
				break;
			case Di:
				b(e, t, r, i);
				break;
			case Oi:
				e ?? x(t, r, i, s);
				break;
			case H:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ee(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, Ce);
		}
		d != null && a ? fr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && fr(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ae(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, hi(e, a), s, u), _ && Ln(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ki(f, r, e);
		}
		_ && Ln(e, null, r, "beforeMount");
		let v = _i(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[wi] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && V(() => {
			try {
				f && Ki(f, r, e), v && g.enter(d), _ && Ln(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ci(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Ui(e[l]) : Hi(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && gi(r, !1), (g = h.onVnodeBeforeUpdate) && Ki(g, r, n, e), f && Ln(n, e, r, "beforeUpdate"), r && gi(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? w(e.dynamicChildren, d, l, r, i, hi(n, a), o) : s || pe(e, n, l, null, r, i, hi(n, a), o, !1), u > 0) {
			if (u & 16) oe(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && oe(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && V(() => {
			g && Ki(g, r, n, e), f && Ln(n, e, r, "updated");
		}, i);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Si(c), d = u && (c.type === H || !Ii(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, oe = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !ne(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (ne(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && vi(e, t, !0)) : pe(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : T(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = Xi(e, r, i);
		if (hr(e) && (s.ctx.renderer = Ce), ia(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = q(Di);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, T = (e, t, n) => {
		let r = t.component = e.component;
		if (Kr(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, fe(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, de = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = bi(e);
					if (n) {
						t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? V(t, i) : l());
							};
							t.flags = 48, V(t, i);
						});
						return;
					}
				}
				let u = t, d;
				gi(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && ue(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ki(d, s, t, c), gi(e, !0);
				let f = Hr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Si(p)), xe(p), e, i, a), t.el = f.el, u === null && Yr(e, f.el), r && V(r, i), (d = t.props && t.props.onVnodeUpdated) && V(() => Ki(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = mr(t);
				if (gi(e, !1), l && ue(l), !m && (o = c && c.onVnodeBeforeMount) && Ki(o, d, t), gi(e, !0), s && Te) {
					let t = () => {
						e.subTree = Hr(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Hr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && V(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					V(() => Ki(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && mr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && V(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Fe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Tn(u), gi(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ei(e, t.props, r, n), fi(e, t.children, n), Xe(), On(e), Ze();
	}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ge(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				he(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && be(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ge(l, d, n, r, i, a, o, s, c) : be(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ie(d, n, r, i, a, o, s, c));
	}, he = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Ui(t[p]) : Hi(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? be(e, a, o, !0, !1, f) : ie(t, r, i, a, o, s, c, l, f);
	}, ge = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Ui(t[u]) : Hi(t[u]);
			if (Ii(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Ui(t[p]) : Hi(t[p]);
			if (Ii(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Ui(t[u]) : Hi(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) E(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Ui(t[u]) : Hi(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					E(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Ii(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? E(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let ee = x ? yi(C) : n;
			for (_ = ee.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Si(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== ee[_] ? _e(n, r, p, 2) : _--);
			}
		}
	}, _e = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) _e(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Ce);
		else if (c === H) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) _e(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Oi) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[ir] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), V(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[ir];
					a._isLeaving && a[ir](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, E = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Xe(), fr(s, null, n, e, !0), Ze()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !mr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ki(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Ln(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && be(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && V(() => {
			_ && Ki(_, t, e), h && Ln(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === H;
		if (a && !i) {
			D(n, r);
			return;
		}
		if (t === Oi) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? cr(e) : e, c = () => {
			a ? m(n) && D(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, D = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ye = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		xi(c), xi(l), r && ue(r), i.stop(), a ? (a.flags |= 8, E(o, e, t, n)) : o && (o.transition = e.vnode.transition, E(o, e, t, n)), s && V(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, V(u, t);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) E(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Gn];
		return n ? h(n) : t;
	}, Se = (e, t, n) => {
		jn(() => {
			e == null ? t._vnode && E(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Yi());
	}, Ce = {
		p: v,
		um: E,
		m: _e,
		r: ve,
		mt: le,
		mc: ie,
		pc: pe,
		pbc: w,
		n: xe,
		o: e
	}, we, Te;
	return i && ([we, Te] = i(Ce)), {
		render: Se,
		hydrate: we,
		createApp: Ir(Se, we)
	};
}
function hi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function gi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function _i(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function vi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Ui(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && vi(t, a)), a.type === Ei && (a.patchFlag === -1 && (a = i[e] = Ui(a)), a.el = t.el), a.type === Di && !a.el && (a.el = t.el);
	}
}
function yi(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function bi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : bi(t);
}
function xi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Si(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Si(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Si(n.activeBranch) : null;
}
var Ci = (e) => e.__isSuspense, wi = /* @__PURE__ */ Symbol("_deferredEnter");
function Ti(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Dn(e);
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), Ei = /* @__PURE__ */ Symbol.for("v-txt"), Di = /* @__PURE__ */ Symbol.for("v-cmt"), Oi = /* @__PURE__ */ Symbol.for("v-stc"), ki = [], U = null;
function W(e = !1) {
	ki.push(U = e ? null : []);
}
function Ai() {
	ki.pop(), U = ki[ki.length - 1] || null;
}
var ji = 1;
function Mi(e, t = !1) {
	ji += e, e < 0 && U && t && (U.hasOnce = !0);
}
function Ni(e) {
	return e.dynamicChildren = ji > 0 ? U || n : null, Ai(), ji > 0 && U && U.push(e), e;
}
function G(e, t, n, r, i, a) {
	return Ni(K(e, t, n, r, i, a, !0));
}
function Pi(e, t, n, r, i) {
	return Ni(q(e, t, n, r, i, !0));
}
function Fi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Ii(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Li = ({ key: e }) => e ?? null, Ri = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ N(e) || g(e) ? {
	i: L,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === H ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Li(t),
		ref: t && Ri(t),
		scopeId: Pn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: L
	};
	return s ? (Wi(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), ji > 0 && !o && U && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && U.push(c), c;
}
var q = zi;
function zi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Er || (e = Di), Fi(e)) {
		let r = Vi(e, t, !0);
		return n && Wi(r, n), ji > 0 && !a && U && (r.shapeFlag & 6 ? U[U.indexOf(e)] = r : U.push(r)), r.patchFlag = -2, r;
	}
	if (pa(e) && (e = e.__vccOpts), t) {
		t = Bi(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = D(e)), y(n) && (/* @__PURE__ */ Yt(n) && !d(n) && (n = s({}, n)), t.style = he(n));
	}
	let o = _(e) ? 1 : Ci(e) ? 128 : Kn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function Bi(e) {
	return e ? /* @__PURE__ */ Yt(e) ? s({}, e) : Qr(e) ? s({}, e[ca] || e) : e : null;
}
function Vi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Gi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Li(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ri(t)) : [a, Ri(t)] : Ri(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== H ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Vi(e.ssContent),
		ssFallback: e.ssFallback && Vi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && sr(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(Ei, null, e, t);
}
function Y(e = "", t = !1) {
	return t ? (W(), Pi(Di, null, e)) : q(Di, null, e);
}
function Hi(e) {
	return e == null || typeof e == "boolean" ? q(Di) : d(e) ? q(H, null, e.slice()) : Fi(e) ? Ui(e) : q(Ei, null, String(e));
}
function Ui(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Vi(e);
}
function Wi(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Wi(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Qr(t) ? t._ctx = L : r === 3 && L && (L.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Wi(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: L
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Gi(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = D([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ki(e, t, n, r = null) {
	mn(e, t, 7, [n, r]);
}
var qi = /* @__PURE__ */ Pr(), Ji = 0;
function Yi() {
	return Ji;
}
function Xi(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || qi, o = {
		uid: Ji++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Me(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: ri(i, a),
		emitsOptions: Br(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = zr.bind(null, o), e.ce && e.ce(o), o;
}
var X = null, Zi = () => X || L, Qi, $i;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Qi = t("__VUE_INSTANCE_SETTERS__", (e) => X = e), $i = t("__VUE_SSR_SETTERS__", (e) => ra = e);
}
var ea = (e) => {
	let t = X;
	return Qi(e), e.scope.on(), () => {
		e.scope.off(), Qi(t);
	};
}, ta = () => {
	X && X.scope.off(), Qi(null);
};
function na(e) {
	return e.vnode.shapeFlag & 4;
}
var ra = !1;
function ia(e, t = !1, n = !1) {
	t && $i(t);
	let { props: r, children: i } = e.vnode, a = na(e);
	$r(e, r, a, t), di(e, i, n || t);
	let o = a ? aa(e, t) : void 0;
	return t && $i(!1), o;
}
function aa(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Nr);
	let { setup: r } = n;
	if (r) {
		Xe();
		let n = e.setupContext = r.length > 1 ? ua(e) : null, i = ea(e), a = pn(r, e, 0, [e.props, n]), o = b(a);
		if (Ze(), i(), (o || e.sp) && !mr(e) && lr(e), o) {
			if (a.then(ta, ta), t) return a.then((n) => {
				$i(!0);
				try {
					oa(e, n, t);
				} finally {
					$i(!1);
				}
			}).catch((t) => {
				hn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else oa(e, a, t);
	} else sa(e, t);
}
function oa(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = rn(t)), sa(e, n);
}
function sa(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var ca = /* @__PURE__ */ Symbol(), la = { get(e, t) {
	return j(e, "get", ""), t === ca ? e : e[t];
} };
function ua(e) {
	return {
		attrs: new Proxy(e.attrs, la),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function da(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(rn(Xt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in jr) return jr[n](e);
		},
		has(e, t) {
			return t in e || t in jr;
		}
	}) : e.proxy;
}
function fa(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function pa(e) {
	return g(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ on(e, t, ra);
function ma(e, t, n) {
	try {
		Mi(-1);
		let r = arguments.length;
		return r === 2 ? y(t) && !d(t) ? Fi(t) ? q(e, null, [t]) : q(e, t) : q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Fi(n) && (n = [n]), q(e, t, n));
	} finally {
		Mi(1);
	}
}
var ha = "3.5.46", ga = void 0, _a = typeof window < "u" && window.trustedTypes;
if (_a) try {
	ga = /* @__PURE__ */ _a.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var va = ga ? (e) => ga.createHTML(e) : (e) => e, ya = "http://www.w3.org/2000/svg", ba = "http://www.w3.org/1998/Math/MathML", xa = typeof document < "u" ? document : null, Sa = xa && /* @__PURE__ */ xa.createElement("template"), Ca = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? xa.createElementNS(ya, e) : t === "mathml" ? xa.createElementNS(ba, e) : n ? xa.createElement(e, { is: n }) : xa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => xa.createTextNode(e),
	createComment: (e) => xa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => xa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Sa.innerHTML = va(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Sa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, wa = /* @__PURE__ */ Symbol("_vtc");
function Ta(e, t, n) {
	let r = e[wa];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ea = /* @__PURE__ */ Symbol("_vod"), Da = /* @__PURE__ */ Symbol("_vsh"), Oa = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Ea] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ka(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ka(e, !0), r.enter(e)) : r.leave(e, () => {
			ka(e, !1);
		}) : ka(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ka(e, t);
	}
};
function ka(e, t) {
	e.style.display = t ? e[Ea] : "none", e[Da] = !t;
}
var Aa = /* @__PURE__ */ Symbol(""), ja = /(?:^|;)\s*display\s*:/;
function Ma(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Pa(r, t, "");
			}
			else for (let e in t) n[e] ?? Pa(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Pa(r, i, "") : Ra(e, i, !_(t) && t ? t[i] : void 0, o) || Pa(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Aa];
			e && (n += ";" + e), r.cssText = n, a = ja.test(n);
		}
	} else t && e.removeAttribute("style");
	Ea in e && (i && t === n || (e[Ea] = a ? r.display : ""), e[Da] && (r.display = "none"));
}
var Na = /\s*!important$/;
function Pa(e, t, n) {
	if (d(n)) n.forEach((n) => Pa(e, t, n));
	else if (n ??= "", t.startsWith("--")) Na.test(n) ? e.setProperty(t, n.replace(Na, ""), "important") : e.setProperty(t, n);
	else {
		let r = La(e, t);
		Na.test(n) ? e.setProperty(se(r), n.replace(Na, ""), "important") : e[r] = n;
	}
}
var Fa = [
	"Webkit",
	"Moz",
	"ms"
], Ia = {};
function La(e, t) {
	let n = Ia[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ia[t] = r;
	r = ce(r);
	for (let n = 0; n < Fa.length; n++) {
		let i = Fa[n] + r;
		if (i in e) return Ia[t] = i;
	}
	return t;
}
function Ra(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var za = "http://www.w3.org/1999/xlink";
function Ba(e, t, n, r, i, a = be(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(za, t.slice(6, t.length)) : e.setAttributeNS(za, t, n) : n == null || a && !xe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Va(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? va(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = xe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ha(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ua(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Wa = /* @__PURE__ */ Symbol("_vei");
function Ga(e, t, n, r, i = null) {
	let a = e[Wa] || (e[Wa] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ja(t);
		r ? Ha(e, n, a[t] = Qa(r, i), s) : o && (Ua(e, n, o, s), a[t] = void 0);
	}
}
var Ka = /(Once|Passive|Capture)$/, qa = /^on:?(?:Once|Passive|Capture)$/;
function Ja(e) {
	let t, n;
	for (; (n = e.match(Ka)) && !qa.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : se(e.slice(2)), t];
}
var Ya = 0, Xa = /* @__PURE__ */ Promise.resolve(), Za = () => Ya ||= (Xa.then(() => Ya = 0), Date.now());
function Qa(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && mn(e, t, 5, a);
			}
		} else mn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Za(), n;
}
var $a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, eo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Ta(e, r, c) : t === "style" ? Ma(e, n, r) : a(t) ? o(t) || Ga(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : to(e, t, r, c)) ? (Va(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ba(e, t, r, c, s, t !== "value")) : e._isVueCE && (no(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Va(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ba(e, t, r, c));
};
function to(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && $a(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return $a(t) && _(n) ? !1 : t in e;
}
function no(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var ro = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => ue(t, e) : t;
};
function io(e) {
	e.target.composing = !0;
}
function ao(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var oo = /* @__PURE__ */ Symbol("_assign"), so = /* @__PURE__ */ Symbol("_initialValue");
function co(e, t, n) {
	return t && (e = e.trim()), n && (e = fe(e)), e;
}
var lo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[so] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[so] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[oo] = ro(i);
		let a = r || i.props && i.props.type === "number";
		Ha(e, t ? "change" : "input", (t) => {
			t.target.composing || e[oo](co(e.value, n, a));
		}), (n || a) && Ha(e, "change", () => {
			e.value = co(e.value, n, a);
		}), t || (Ha(e, "compositionstart", io), Ha(e, "compositionend", ao), Ha(e, "change", ao));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[so];
		delete e[so], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[oo](co(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[oo] = ro(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? fe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, uo = {
	deep: !0,
	created(e, t, n) {
		e[oo] = ro(n), Ha(e, "change", () => {
			let t = e._modelValue, n = go(e), r = e.checked, i = e[oo];
			if (d(t)) {
				let e = De(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(_o(e, r));
		});
	},
	mounted: fo,
	beforeUpdate(e, t, n) {
		e[oo] = ro(n), fo(e, t, n);
	}
};
function fo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = De(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ee(t, _o(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var po = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ha(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? fe(go(e)) : go(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[oo](i);
			} finally {
				Cn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[oo] = ro(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		ho(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[oo] = ro(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && mo(t, r[1], r[0]) || ho(e, t, n);
	}
};
function mo(e, t, n) {
	if (!n || d(e)) return Ee(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function ho(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = go(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : De(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(fe(s));
			} else if (Ee(go(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function go(e) {
	return "_value" in e ? e._value : e.value;
}
function _o(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var vo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], yo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => vo.some((n) => e[`${n}Key`] && !t.includes(n))
}, bo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = yo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, xo = /* @__PURE__ */ s({ patchProp: eo }, Ca), So;
function Co() {
	return So ||= pi(xo);
}
var wo = ((...e) => {
	let t = Co().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Eo(e);
		if (!r) return;
		let i = t._component;
		g(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, To(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function To(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Eo(e) {
	return _(e) ? document.querySelector(e) : e;
}
// node_modules/vue-router/dist/injectionSymbols-CGHHjbrE.js
var Do = (e) => e.startsWith("/");
function Oo(e) {
	return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function ko(e) {
	return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && Oo(e.default);
}
var Q = Object.assign;
function Ao(e, t) {
	let n = {};
	for (let r in t) {
		let i = t[r];
		n[r] = Mo(i) ? i.map(e) : e(i);
	}
	return n;
}
var jo = () => {}, Mo = Array.isArray;
function No(e, t) {
	let n = {};
	for (let r in e) n[r] = r in t ? t[r] : e[r];
	return n;
}
var Po = Symbol("");
function Fo(e, t) {
	return Q(/* @__PURE__ */ Error(), {
		type: e,
		[Po]: !0
	}, t);
}
function Io(e, t) {
	return e instanceof Error && Po in e && (t == null || !!(e.type & t));
}
var Lo = Symbol(""), Ro = Symbol(""), zo = Symbol(""), Bo = Symbol(""), Vo = Symbol(""), Ho = Symbol(""), Uo = typeof document < "u", Wo = /#/g, Go = /&/g, Ko = /\//g, qo = /=/g, Jo = /\?/g, Yo = /\+/g, Xo = /'/g, Zo = /%5B/g, Qo = /%5D/g, $o = /%5E/g, es = /%60/g, ts = /%7B/g, ns = /%7C/g, rs = /%7D/g, is = /%20/g;
function as(e) {
	return e == null ? "" : encodeURI("" + e).replace(ns, "|").replace(Zo, "[").replace(Qo, "]");
}
function os(e) {
	return as(e).replace(ts, "{").replace(rs, "}").replace($o, "^");
}
function ss(e) {
	return as(e).replace(Yo, "%2B").replace(is, "+").replace(Wo, "%23").replace(Go, "%26").replace(Xo, "%27").replace(es, "`").replace(ts, "{").replace(rs, "}").replace($o, "^");
}
function cs(e) {
	return ss(e).replace(qo, "%3D");
}
function ls(e) {
	return as(e).replace(Wo, "%23").replace(Jo, "%3F");
}
function us(e) {
	return ls(e).replace(Ko, "%2F");
}
function ds(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var fs = /\/$/, ps = (e) => e.replace(fs, "");
function ms(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = xs(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: ds(o)
	};
}
function hs(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function gs(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && _s(t.matched[r], n.matched[i]) && vs(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function _s(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function vs(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!ys(e[n], t[n])) return !1;
	return !0;
}
function ys(e, t) {
	return Mo(e) ? bs(e, t) : Mo(t) ? bs(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function bs(e, t) {
	return Mo(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function xs(e, t) {
	if (Do(e)) return e;
	if (!e) return t;
	let n = t.split("/"), r = e.split("/"), i = r[r.length - 1];
	(i === ".." || i === ".") && r.push("");
	let a = n.length - 1, o, s;
	for (o = 0; o < r.length; o++) if (s = r[o], s !== ".") {
		if (s === "..") a > 1 && a--;
		else break;
	}
	return n.slice(0, a).join("/") + "/" + r.slice(o).join("/");
}
var Ss = {
	path: "/",
	name: void 0,
	params: {},
	query: {},
	hash: "",
	fullPath: "/",
	matched: [],
	meta: {},
	redirectedFrom: void 0
};
function Cs(e) {
	let t = {};
	for (let n in Ss) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return /* @__PURE__ */ Ut(t);
}
function ws(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function Ts(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function Es(e) {
	let t = zn(zo), n = zn(Bo), r = Z(() => {
		let n = F(e.to);
		return t.resolve(n);
	}), i = Z(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(_s.bind(null, i));
		if (o > -1) return o;
		let s = Ms(e[t - 2]);
		return t > 1 && Ms(i) === s && a[a.length - 1].path !== s ? a.findIndex(_s.bind(null, e[t - 2])) : o;
	}), a = Z(() => i.value > -1 && js(n.params, r.value.params)), o = Z(() => i.value > -1 && i.value === n.matched.length - 1 && vs(n.params, r.value.params));
	function s(n = {}) {
		if (As(n)) {
			n.preventDefault?.();
			let r = t[F(e.replace) ? "replace" : "push"](F(e.to)).catch(jo);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: Z(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function Ds(e) {
	return e.length === 1 ? e[0] : e;
}
var Os = /* @__PURE__ */ z({
	name: "RouterLink",
	compatConfig: { MODE: 3 },
	props: {
		to: {
			type: [String, Object],
			required: !0
		},
		replace: Boolean,
		activeClass: String,
		exactActiveClass: String,
		custom: Boolean,
		ariaCurrentValue: {
			type: String,
			default: "page"
		},
		viewTransition: Boolean
	},
	useLink: Es,
	setup(e, { slots: t }) {
		let n = /* @__PURE__ */ Ht(Es(e)), { options: r } = zn(zo), i = Z(() => ({
			[Ns(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[Ns(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && Ds(t.default(n));
			return e.custom ? r : ma("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), ks = /\b_blank\b/i;
function As(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || ks.test(t?.getAttribute?.("target") || ""));
}
function js(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (Mo(r)) {
			if (!Mo(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function Ms(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var Ns = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-BMoSDrUg.js
function Ps(e) {
	if (!e) {
		if (Uo) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), ps(e);
}
var Fs = /^[^#]+#/;
function Is(e, t) {
	return e.replace(Fs, "#") + t;
}
function Ls(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function Rs(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = Ls(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var zs = "vue-router:scroll";
function Bs() {
	try {
		return Q({}, JSON.parse(sessionStorage[zs]));
	} catch {
		return {};
	}
}
var Vs = /*#__PURE__*/ Bs();
function Hs() {
	try {
		sessionStorage[zs] = JSON.stringify(Vs);
	} catch {}
}
function Us(e, t) {
	return (history.state ? history.state.position - t : -1) + e;
}
function Ws(e, t = 0) {
	history.scrollRestoration === "manual" && (Vs[Us(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, Hs());
}
function Gs(e) {
	let t = Us(e, 0), n = Vs[t];
	return delete Vs[t], Hs(), n;
}
function Ks(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(Yo, " "), i = r.indexOf("="), a = ds(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : ds(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			Mo(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function qs(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = cs(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Mo(r) ? r.map((e) => e && ss(e)) : [r && ss(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Js(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Mo(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Ys() {
	let e = [];
	function t(t) {
		return e.push(t), () => {
			let n = e.indexOf(t);
			n > -1 && e.splice(n, 1);
		};
	}
	function n() {
		e = [];
	}
	return {
		add: t,
		list: () => e.slice(),
		reset: n
	};
}
function Xs(e, t, n, r, i, a = (e) => e()) {
	return () => new Promise((r, i) => {
		let o = (e) => {
			e === !1 ? i(Fo(4, {
				from: n,
				to: t
			})) : e instanceof Error ? i(e) : ws(e) ? i(Fo(2, {
				from: t,
				to: e
			})) : r();
		}, s = a(() => e.call(void 0, t, n, o)), c = Promise.resolve(s);
		e.length < 3 && (c = c.then(o)), c.catch((e) => i(e));
	});
}
function Zs(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let n of e) for (let e in n.components) {
		let r = n.components[e];
		if (t === "beforeRouteEnter" && !Oo(r)) {
			let t = r();
			a.push(() => t.then((t) => {
				if (!t) throw Error(`Couldn't resolve component "${e}" at "${n.path}"`);
				let r = ko(t) ? t.default : t;
				n.mods[e] = t, n.components[e] = r;
			}));
		}
	}
	return a;
}
function Qs(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => _s(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => _s(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-CtWCmpOu.js
var $s = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function ec(e) {
	let t = zn(Vo), n = Z(() => e.route || t.value), r = zn(Ro, 0), i = Z(() => {
		let e = F(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), a = Z(() => n.value.matched[i.value]);
	Rn(Ro, Z(() => i.value + 1)), Rn(Lo, a), Rn(Vo, n), Rn(Bo, Cs(n));
	let o = /* @__PURE__ */ new Set();
	Rn(Ho, o);
	let s = /* @__PURE__ */ $t(), c = Ss;
	return Hn(() => [
		s.value,
		a.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards));
	}, { flush: "post" }), [
		n,
		a,
		s,
		(e) => {
			if (c !== e && n.value === e) {
				let t = c;
				c = e;
				for (let n of o) n(e, t);
			}
		}
	];
}
var tc = /*#__PURE__*/ z({
	name: "RouterView",
	inheritAttrs: !1,
	props: $s,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = ec(e), { app: c } = Zi().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return nc(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				Cn(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = ma(d, Q({}, p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, t, {
				onVnodeUnmounted: void 0,
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return nc(n.default, {
				Component: m,
				route: s
			}) || m;
		};
	}
});
function nc(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var rc = tc;
// node_modules/vue-router/dist/useApi-A8c8Zi5P.js
function ic(e) {
	return zn(Bo);
}
// node_modules/vue-router/dist/vue-router.js
function ac(e = "") {
	let t = [], n = [["", {}]], r = 0;
	e = Ps(e);
	function i(e, t = {}) {
		r++, r !== n.length && n.splice(r), n.push([e, t]);
	}
	function a(e, n, { direction: r, delta: i }) {
		let a = {
			direction: r,
			delta: i,
			type: "pop"
		};
		for (let r of t) r(e, n, a);
	}
	let o = {
		location: "",
		state: {},
		base: e,
		createHref: Is.bind(null, e),
		replace(e, t) {
			n.splice(r--, 1), i(e, t);
		},
		push(e, t) {
			i(e, t);
		},
		listen(e) {
			return t.push(e), () => {
				let n = t.indexOf(e);
				n > -1 && t.splice(n, 1);
			};
		},
		destroy() {
			t = [], n = [["", {}]], r = 0;
		},
		go(e, t = !0) {
			let i = this.location, o = e < 0 ? "back" : "forward", s = r;
			r = Math.max(0, Math.min(r + e, n.length - 1)), e = r - s, t && e && a(this.location, i, {
				direction: o,
				delta: e
			});
		}
	};
	return Object.defineProperty(o, "location", {
		enumerable: !0,
		get: () => n[r][0]
	}), Object.defineProperty(o, "state", {
		enumerable: !0,
		get: () => n[r][1]
	}), o;
}
var oc = {
	type: 0,
	value: ""
}, sc = /[a-zA-Z0-9_]/;
function cc(e) {
	if (!e) return [[]];
	if (e === "/") return [[oc]];
	if (!Do(e)) throw Error(`Invalid path "${e}"`);
	function t(e) {
		throw Error(`ERR (${n})/"${l}": ${e}`);
	}
	let n = 0, r = n, i = [], a;
	function o() {
		a && i.push(a), a = [];
	}
	let s = 0, c, l = "", u = "";
	function d() {
		if (!l) return;
		let r = a[a.length - 1];
		if (r?.type === 1 && r.repeatable) throw /* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);
		if (n === 0) a.push({
			type: 0,
			value: l
		});
		else if (n === 1 || n === 2 || n === 3) {
			if (a.length && (c === "*" || c === "+")) throw /* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);
			a.push({
				type: 1,
				value: l,
				regexp: u,
				repeatable: c === "*" || c === "+",
				optional: c === "*" || c === "?"
			});
		} else t("Invalid state to consume buffer");
		l = "";
	}
	function f() {
		l += c;
	}
	for (; s < e.length;) switch (c = e[s++], n) {
		case 0:
			c === "\\" ? (r = n, n = 4) : c === "/" ? (l && d(), o()) : c === ":" ? (d(), n = 1) : f();
			break;
		case 4:
			f(), n = r;
			break;
		case 1:
			c === "(" ? n = 2 : sc.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
			break;
		case 2:
			c === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + c : n = 3 : u += c;
			break;
		case 3:
			d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--, u = "";
			break;
		default: t("Unknown state");
	}
	return n === 2 && t(`Unfinished custom RegExp for param "${l}"`), d(), o(), i;
}
var lc = "[^/]+?", uc = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, dc = /[.+*?^${}()[\]/\\|]/g;
function fc(e, t) {
	let n = Q({}, uc, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(dc, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || lc;
				if (d !== lc) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(dc, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
			}
			e.push(c);
		}
		r.push(e);
	}
	if (n.strict && n.end) {
		let e = r.length - 1;
		r[e][r[e].length - 1] += .7000000000000001;
	}
	n.strict || (i += "/?"), n.end ? i += "$" : n.strict && !i.endsWith("/") && (i += "(?:/|$)");
	let s = new RegExp(i, n.sensitive ? "" : "i");
	function c(e) {
		let t = e.match(s), n = {};
		if (!t) return null;
		for (let e = 1; e < t.length; e++) {
			let r = t[e] || "", i = a[e - 1];
			n[i.name] = r && i.repeatable ? r.split("/") : r;
		}
		return n;
	}
	function l(t) {
		let n = "", r = !1;
		for (let i of e) {
			r && n.endsWith("/") || (n += "/"), r = !1;
			for (let e of i) if (e.type === 0) n += e.value;
			else if (e.type === 1) {
				let { value: a, repeatable: o, optional: s } = e, c = a in t ? t[a] : "";
				if (Mo(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = Mo(c) ? c.join("/") : c;
				if (!l) {
					if (s) i.length < 2 && (n.endsWith("/") ? n = n.slice(0, -1) : r = !0);
					else throw Error(`Missing required param "${a}"`);
				}
				n += l;
			}
		}
		return n || "/";
	}
	return {
		re: s,
		score: r,
		keys: a,
		parse: c,
		stringify: l
	};
}
function pc(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function mc(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = pc(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (hc(r)) return 1;
		if (hc(i)) return -1;
	}
	return i.length - r.length;
}
function hc(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var gc = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function _c(e, t, n) {
	let r = Q(fc(cc(e.path), n), {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !r.record.aliasOf == !t.record.aliasOf && t.children.push(r), r;
}
function vc(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = No(gc, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = bc(e);
		s.aliasOf = r && r.record;
		let l = No(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(bc(Q({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Do(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = _c(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !Sc(d) && o(e.name)), Dc(d) && c(d), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			o(f);
		} : jo;
	}
	function o(e) {
		if (Ts(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(o), t.alias.forEach(o));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(o), e.alias.forEach(o);
		}
	}
	function s() {
		return n;
	}
	function c(e) {
		let t = Tc(e, n);
		n.splice(t, 0, e), e.record.name && !Sc(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw Fo(1, { location: e });
			s = i.record.name;
			let n = yc(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = Q({}, n, e.params && yc(e.params, i.keys.map((e) => e.name))), wc(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Fo(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = Q({}, t.params, e.params), wc(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: Cc(c)
		};
	}
	e.forEach((e) => a(e));
	function u() {
		n.length = 0, r.clear();
	}
	return {
		addRoute: a,
		resolve: l,
		removeRoute: o,
		clearRoutes: u,
		getRoutes: s,
		getRecordMatcher: i
	};
}
function yc(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function bc(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: xc(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function xc(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function Sc(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function Cc(e) {
	return e.reduce((e, t) => Q(e, t.meta), {});
}
function wc(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function Tc(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		mc(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = Ec(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function Ec(e) {
	let t = e;
	for (; t = t.parent;) if (Dc(t) && mc(e, t) === 0) return t;
}
function Dc({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Oc(e) {
	let t = e.matcher || vc(e.routes, e), n = e.parseQuery || Ks, r = e.stringifyQuery || qs, i = e.history, a = Ys(), o = Ys(), s = Ys(), c = /* @__PURE__ */ $t(Ss), l = /* @__PURE__ */ $t(0), u = Ss;
	Uo && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = Ao.bind(null, (e) => "" + e), f = Ao.bind(null, (e) => e == null ? e : us(e)), p = Ao.bind(null, ds);
	function m(e, n) {
		let r, i;
		Ts(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
		let a = t.addRoute(i, r);
		return l.value++, () => {
			a(), l.value++;
		};
	}
	function h(e) {
		let n = t.getRecordMatcher(e);
		n && (t.removeRoute(n), l.value++);
	}
	function g() {
		t.clearRoutes(), l.value++;
	}
	function _() {
		return t.getRoutes().map((e) => e.record);
	}
	function v(e) {
		return !!t.getRecordMatcher(e);
	}
	function y(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? Ss : c.value;
			let r = ms(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return Q(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = Q({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Ss : c.value));
		let o;
		e.path == null ? (o = Q({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = Q({}, e, { path: ms(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = hs(r, Q({}, e, {
			hash: os(u),
			path: s.path
		})), h = i.createHref(m);
		return Q({
			fullPath: m,
			hash: u,
			query: r === qs ? Js(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function b(e) {
		return typeof e == "string" ? ms(n, e, c.value.path) : Q({}, e);
	}
	function x(e, t) {
		if (u !== e) return Fo(8, {
			from: t,
			to: e
		});
	}
	function S(e) {
		return te(e);
	}
	function C(e) {
		return S(Q(b(e), { replace: !0 }));
	}
	function ee(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = b(i) : { path: i }, i.params = {}), Q({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function te(e, t) {
		let n = u = y(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = ee(n, i);
		if (l) return te(Q(b(l), {
			state: typeof l == "object" ? Q({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && gs(r, i, n) && (f = Fo(16, {
			to: d,
			from: i
		}), pe(i, i)), (f ? Promise.resolve(f) : ie(d, i)).catch((e) => Io(e) ? Io(e, 2) ? e : fe(e) : ue(e, d, i)).then((e) => {
			if (e) {
				if (Io(e, 2)) return te(Q({ replace: s }, b(e.to), {
					state: typeof e.to == "object" ? Q({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = w(d, i, !0, s, a);
			return ae(d, i, e), e;
		});
	}
	function ne(e, t) {
		let n = x(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function re(e) {
		let t = ge.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ie(e, t) {
		let n, [r, i, s] = Qs(e, t);
		n = Zs(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Xs(r, e, t));
		});
		let c = ne.bind(null, e, t);
		return n.push(c), E(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Xs(r, e, t));
			return n.push(c), E(n);
		}).then(() => {
			n = Zs(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Xs(r, e, t));
			});
			return n.push(c), E(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Mo(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Xs(i, e, t));
				else n.push(Xs(r.beforeEnter, e, t));
			}
			return n.push(c), E(n);
		}).then(() => (n = Zs(s, "beforeRouteEnter", e, t, re), n.push(c), E(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Xs(r, e, t));
			return n.push(c), E(n);
		}).catch((e) => Io(e, 8) ? e : Promise.reject(e));
	}
	function ae(e, t, n) {
		s.list().forEach((r) => re(() => r(e, t, n)));
	}
	function w(e, t, n, r, a) {
		let o = x(e, t);
		if (o) return o;
		let s = t === Ss, l = Uo && (s || !n) && Gs(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, pe(e, t, l), fe();
	}
	let oe;
	function se() {
		oe ||= i.listen((e, t, n) => {
			if (!_e.listening) return;
			let r = y(e), a = ee(r, _e.currentRoute.value);
			if (a) {
				te(Q(a, {
					replace: !0,
					force: !0
				}), r).catch(jo);
				return;
			}
			u = r;
			let o = c.value;
			Uo && n.delta && Ws(o.fullPath, n.delta), ie(r, o).catch((e) => Io(e, 12) ? e : Io(e, 2) ? (te(Q(b(e.to), { force: !0 }), r).then((e) => {
				Io(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(jo), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ue(e, r, o))).then((e) => {
				e ||= w(r, o, !1), e && (n.delta && !Io(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && Io(e, 20) && i.go(-1, !1)), ae(r, o, e);
			}).catch(jo);
		});
	}
	let ce = Ys(), le = Ys(), T;
	function ue(e, t, n) {
		fe(e);
		let r = le.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function de() {
		return T && c.value !== Ss ? Promise.resolve() : new Promise((e, t) => {
			ce.add([e, t]);
		});
	}
	function fe(e) {
		return T || (T = !e, se(), ce.list().forEach(([t, n]) => e ? n(e) : t()), ce.reset()), e;
	}
	function pe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Uo || !i ? Promise.resolve() : Cn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && Rs(e)).catch((e) => t === c.value && ue(e, t, n));
	}
	let me = (e) => i.go(e), he, ge = /* @__PURE__ */ new Set(), _e = {
		currentRoute: c,
		listening: !0,
		addRoute: m,
		removeRoute: h,
		clearRoutes: g,
		hasRoute: v,
		getRoutes: _,
		resolve: y,
		options: e,
		push: S,
		replace: C,
		go: me,
		back: () => me(-1),
		forward: () => me(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: le.add,
		isReady: de,
		install(e) {
			e.vapor || (e.component("RouterLink", Os), e.component("RouterView", rc)), e.config.globalProperties.$router = _e, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => F(c)
			}), Uo && !he && c.value === Ss && (he = !0, S(i.location).catch((e) => {})), e.provide(zo, _e), e.provide(Bo, Cs(c)), e.provide(Vo, c);
			let t = e.unmount;
			ge.add(e), e.unmount = function() {
				ge.delete(e), ge.size < 1 && (u = Ss, oe && oe(), oe = null, c.value = Ss, he = !1, T = !1), t();
			};
		}
	};
	function E(e) {
		return e.reduce((e, t) => e.then(() => re(t)), Promise.resolve());
	}
	return _e;
}
// src/components/UiIcon.vue?vue&type=script&setup=true&lang.ts
var kc = {
	class: "icon",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, Ac = ["d"], $ = /* @__PURE__ */ z({
	__name: "UiIcon",
	props: { name: {} },
	setup(e) {
		let t = {
			home: "M3 11 12 4l9 7M5 10v10h14V10",
			settings: "M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z",
			menu: "M4 6h16M4 12h16M4 18h16",
			sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
			moon: "M20.5 13a8.5 8.5 0 1 1-9.5-9.5A7 7 0 0 0 20.5 13Z",
			arrow: "M5 12h14m-5-5 5 5-5 5",
			chevron: "m6 9 6 6 6-6",
			drop: "M12 3C9 8 5 11 5 15a7 7 0 0 0 14 0c0-4-4-7-7-12ZM8 15a4 4 0 0 0 4 4",
			thermo: "M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0ZM12 10v7",
			pump: "M8 3h8m-4 0v4m-4 14h8m-4 0v-4M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M3 9v6m18-6v6m-18-3h4m10 0h4m-9-3v6m-3-3h6",
			clock: "M20.5 12a8.5 8.5 0 1 0-17 0 8.5 8.5 0 0 0 17 0M12 7v5l3 2",
			calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2",
			sliders: "M4 7h4m4 0h8M4 17h9m4 0h3M12 7a2 2 0 1 0-4 0 2 2 0 0 0 4 0M17 17a2 2 0 1 0-4 0 2 2 0 0 0 4 0",
			link: "m10 13 4-4m-5 8-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 6a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2",
			plus: "M12 5v14M5 12h14",
			trash: "M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6",
			check: "m5 12 4 4L19 6",
			info: "M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0M12 11v6m0-10v.1",
			eye: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0",
			play: "m8 4 12 8-12 8Z",
			warning: "m12 3 10 18H2L12 3ZM12 9v5m0 3v.1",
			refresh: "M20 7v5h-5M4 17v-5h5M5.5 7a8 8 0 0 1 13 0L20 12M4 12l1.5 5a8 8 0 0 0 13 0",
			close: "m6 6 12 12M6 18 18 6",
			download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
			upload: "M12 15V4m-5 5 5-5 5 5M5 20h14"
		};
		return (n, r) => (W(), G("svg", kc, [K("path", { d: t[e.name] || t.info }, null, 8, Ac)]));
	}
}), jc = {
	class: "app-navigation",
	"aria-label": "Hauptnavigation"
}, Mc = /* @__PURE__ */ z({
	__name: "AppNavigation",
	setup(e) {
		let t = ic(), n = [{
			to: "/",
			name: "dashboard",
			label: "Übersicht",
			icon: "home"
		}, {
			to: "/settings",
			name: "settings",
			label: "Einstellungen",
			icon: "settings"
		}];
		return (e, r) => (W(), G("nav", jc, [(W(), G(H, null, B(n, (e) => q(F(Os), {
			key: e.name,
			to: e.to,
			class: D({ active: F(t).name === e.name })
		}, {
			default: In(() => [q($, { name: e.icon }, null, 8, ["name"]), K("span", null, O(e.label), 1)]),
			_: 2
		}, 1032, ["to", "class"])), 64))]));
	}
});
// src/composables/useMediaQuery.ts
function Nc(e) {
	let t = /* @__PURE__ */ P(!1), n, r = () => {
		t.value = n?.matches ?? !1;
	};
	return Sr(() => {
		n = window.matchMedia?.(e), r(), n?.addEventListener("change", r);
	}), wr(() => n?.removeEventListener("change", r)), t;
}
// src/assets/images/icon.svg
var Pc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%2310151d'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", Fc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%23eef4fc'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", Ic = ["data-theme"], Lc = { class: "app-header" }, Rc = { class: "header-inner" }, zc = ["src"], Bc = { class: "header-actions" }, Vc = ["disabled", "aria-label"], Hc = ["aria-label"], Uc = { class: "panel-viewport" }, Wc = { class: "page-footer" }, Gc = /* @__PURE__ */ z({
	__name: "App",
	props: {
		state: {},
		saveSettings: {},
		importHistory: {},
		resetLearning: {},
		exportBackup: {},
		importBackup: {}
	},
	emits: ["refresh"],
	setup(e) {
		let t = e, n = Nc("(max-width: 640px)"), r = /* @__PURE__ */ P(null), i = /* @__PURE__ */ P(null), a = Z(() => i.value ?? !!t.state.darkMode);
		return (t, o) => (W(), G("div", {
			class: "app-shell",
			"data-theme": a.value ? "dark" : "light"
		}, [
			K("header", Lc, [K("div", Rc, [
				q(F(Os), {
					class: "brand",
					to: "/",
					"aria-label": "Zirkulation – zur Übersicht"
				}, {
					default: In(() => [K("img", {
						class: "brand-logo",
						src: a.value ? F(Fc) : F(Pc),
						alt: "",
						width: "38",
						height: "38"
					}, null, 8, zc), o[3] ||= K("span", { class: "brand-wordmark" }, [K("strong", null, "Warmwasser"), K("span", null, "Zirkulation")], -1)]),
					_: 1
				}),
				(W(), Pi(tr, {
					to: r.value || "body",
					disabled: !F(n) || !r.value
				}, [q(Mc)], 8, ["to", "disabled"])),
				K("div", Bc, [K("button", {
					class: "icon-button refresh-button",
					disabled: e.state.loading,
					"aria-label": e.state.loading ? "Wird geladen …" : "Aktualisieren",
					title: "Aktualisieren",
					onClick: o[0] ||= (e) => t.$emit("refresh")
				}, [q($, { name: "refresh" })], 8, Vc), K("button", {
					class: "icon-button theme-button",
					"aria-label": a.value ? "Helle Ansicht aktivieren" : "Dunkle Ansicht aktivieren",
					onClick: o[1] ||= (e) => i.value = !a.value
				}, [q($, { name: a.value ? "sun" : "moon" }, null, 8, ["name"])], 8, Hc)])
			])]),
			K("div", Uc, [q(F(rc), null, {
				default: In(({ Component: n }) => [(W(), Pi(gr, null, [(W(), Pi(Dr(n), {
					state: e.state,
					"save-settings": e.saveSettings,
					"import-history": e.importHistory,
					"reset-learning": e.resetLearning,
					"export-backup": e.exportBackup,
					"import-backup": e.importBackup,
					onRefresh: o[2] ||= (e) => t.$emit("refresh")
				}, null, 40, [
					"state",
					"save-settings",
					"import-history",
					"reset-learning",
					"export-backup",
					"import-backup"
				]))], 1024))]),
				_: 1
			}), K("footer", Wc, [K("span", null, [o[4] ||= K("i", { class: "status-dot" }, null, -1), e.state.error ? (W(), G(H, { key: 0 }, [J("Verbindung unterbrochen")], 64)) : e.state.updatedAt ? (W(), G(H, { key: 1 }, [J("Aktualisiert " + O(new Date(e.state.updatedAt).toLocaleTimeString("de-DE")) + " · alle 15 Sekunden", 1)], 64)) : (W(), G(H, { key: 2 }, [J("Verbindung mit Home Assistant")], 64))]), o[5] ||= K("span", null, "Warmwasser-Zirkulation", -1)])]),
			K("div", {
				ref_key: "bottomNavigation",
				ref: r,
				class: "bottom-navigation"
			}, null, 512)
		], 8, Ic));
	}
}), Kc = () => ({
	darkMode: !1,
	entries: [],
	loading: !0,
	error: null,
	updatedAt: null
});
function qc() {
	let e = /* @__PURE__ */ Ht(Kc());
	return {
		state: e,
		reset() {
			Object.assign(e, Kc());
		},
		setTheme(t) {
			e.darkMode = t;
		},
		receive(t) {
			if (!t || !Array.isArray(t.entries)) throw Error("invalid_response");
			e.entries = t.entries, e.error = null, e.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		}
	};
}
// src/composables/useHomeAssistantPanel.ts
function Jc() {
	let e = qc(), t = null, n = !1, r = null, i = !1, a = !1, o = 0, s = 0;
	function c(r) {
		let i = t === null;
		t = r, e.setTheme(!!r.themes?.darkMode), i && n && e.state.updatedAt === null && p();
	}
	function l() {
		n || (n = !0, e.reset(), e.setTheme(!!t?.themes?.darkMode), r = window.setInterval(() => {
			document.visibilityState !== "hidden" && p();
		}, 15e3), p());
	}
	function u() {
		n = !1, o++, s++, r !== null && window.clearInterval(r), r = null, i = !1, a = !1;
	}
	async function d(r) {
		let i = t;
		if (!i || !n) throw Error("unavailable");
		if (a) throw Error("busy");
		a = !0, s++;
		let c = o;
		try {
			if (await i.callWS(r), !n || c !== o) throw Error("unavailable");
			let t = await i.callWS({ type: "warmwasser_zirkulation/status" });
			if (!n || c !== o) throw Error("unavailable");
			e.receive(t);
		} finally {
			c === o && (a = !1);
		}
	}
	async function f(e) {
		let r = t;
		if (!r || !n) throw Error("unavailable");
		let i = await r.callWS({
			type: "warmwasser_zirkulation/export_backup",
			entry_id: e
		});
		if (!i || typeof i.backup != "object" || i.backup === null) throw Error("invalid_response");
		return i.backup;
	}
	async function p() {
		if (!t || !n || i || a) return;
		let r = o, c = ++s;
		i = !0, e.state.loading = !0;
		try {
			let i = await t.callWS({ type: "warmwasser_zirkulation/status" });
			if (!n || r !== o || c !== s) return;
			e.receive(i);
		} catch {
			n && r === o && c === s && (e.state.error = "Betriebsdaten konnten nicht geladen werden. Verbindung und Administratorrechte prüfen.");
		} finally {
			r === o && (i = !1, e.state.loading = !1);
		}
	}
	return {
		state: e.state,
		setHass: c,
		connect: l,
		disconnect: u,
		refresh: p,
		configure: (e, t, n) => d({
			type: "warmwasser_zirkulation/configure",
			entry_id: e,
			settings: t,
			revision: n
		}),
		importHistory: (e) => d({
			type: "warmwasser_zirkulation/import_history",
			entry_id: e
		}),
		resetLearning: (e) => d({
			type: "warmwasser_zirkulation/reset_learning",
			entry_id: e,
			confirm: !0
		}),
		exportBackup: f,
		importBackup: (e, t) => d({
			type: "warmwasser_zirkulation/import_backup",
			entry_id: e,
			backup: t,
			confirm: !0
		})
	};
}
// src/composables/useSidebarSwipe.ts
function Yc(e, t) {
	let n = null, r = () => {
		n = null;
	};
	function i(t) {
		if (r(), t.touches.length !== 1) return;
		let i = t.touches[0], a = i.clientX - e.getBoundingClientRect().left;
		a < 0 || a > 28 || t.composedPath().some((e) => e instanceof HTMLElement && e.matches("button, a, input, select, textarea, [contenteditable=\"true\"]")) || (n = {
			id: i.identifier,
			x: i.clientX,
			y: i.clientY,
			at: performance.now()
		});
	}
	function a(e) {
		if (!n) return;
		if (e.touches.length !== 1) {
			r();
			return;
		}
		let t = Array.from(e.touches).find((e) => e.identifier === n.id);
		if (!t) {
			r();
			return;
		}
		let i = t.clientX - n.x, a = t.clientY - n.y;
		(i < -12 || Math.abs(a) > 24 && Math.abs(a) > Math.abs(i)) && r();
	}
	function o(e) {
		let i = n;
		if (r(), !i || e.touches.length) return;
		let a = Array.from(e.changedTouches).find((e) => e.identifier === i.id);
		if (!a) return;
		let o = a.clientX - i.x, s = Math.abs(a.clientY - i.y), c = performance.now() - i.at;
		c >= 0 && c <= 700 && o >= 70 && s <= 48 && o >= s * 1.75 && t();
	}
	return e.addEventListener("touchstart", i, { passive: !0 }), e.addEventListener("touchmove", a, { passive: !0 }), e.addEventListener("touchend", o, { passive: !0 }), e.addEventListener("touchcancel", r, { passive: !0 }), () => {
		r(), e.removeEventListener("touchstart", i), e.removeEventListener("touchmove", a), e.removeEventListener("touchend", o), e.removeEventListener("touchcancel", r);
	};
}
// src/components/UsageHeatmap.vue?vue&type=script&setup=true&lang.ts
var Xc = {
	class: "heatmap heatmap-card surface",
	"aria-label": "Zapfmuster nach Wochentag"
}, Zc = { class: "heatmap-header" }, Qc = {
	key: 0,
	class: "planning-note"
}, $c = {
	key: 1,
	class: "empty-heatmap"
}, el = { class: "heatmap-controls" }, tl = { class: "overlay-toggles" }, nl = { class: "heatmap-scroll" }, rl = { key: 0 }, il = {
	key: 1,
	class: "visually-hidden"
}, al = { scope: "row" }, ol = [
	"data-row",
	"data-slot",
	"tabindex",
	"onFocus",
	"onKeydown",
	"title",
	"aria-label",
	"onClick"
], sl = { class: "legend" }, cl = {
	class: "cell-detail",
	"aria-live": "polite"
}, ll = { class: "heatmap-help" }, ul = { class: "subtle" }, dl = {
	key: 2,
	class: "calendar-hint"
}, fl = /* @__PURE__ */ z({
	__name: "UsageHeatmap",
	props: { data: {} },
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!0), r = /* @__PURE__ */ P(!0), i = /* @__PURE__ */ P(!0), a = /* @__PURE__ */ P({
			row: 0,
			slot: 0
		}), o = /* @__PURE__ */ P(null), s = Z(() => {
			if (!o.value) return "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
			let e = t.data.rows.find((e) => e.key === o.value.row);
			return e ? d(e.key, o.value.slot, e.cells[o.value.slot]) : "Eine Zelle auswählen, um Beobachtungstage und Zapfvorgänge zu sehen.";
		}), c = {
			mon: "Montag",
			tue: "Dienstag",
			wed: "Mittwoch",
			thu: "Donnerstag",
			fri: "Freitag",
			sat: "Samstag",
			sun_holiday: "Sonn-/Feiertage"
		}, l = (e) => `${String(Math.floor(e / 2)).padStart(2, "0")}:${e % 2 ? "30" : "00"}`, u = new Intl.NumberFormat("de-DE", {
			style: "percent",
			maximumFractionDigits: 0
		});
		function d(e, t, n) {
			let r = `${c[e]} · ${l(t)}–${l(t + 1)}`;
			return [
				n.ratio === null ? `${r}: Keine ausreichend beobachteten Tage. ${n.partial_days} Tage mit Teilmessungen.` : `${r}: ${n.event_days} von ${n.observed_days} beobachteten Tagen mit Zapfvorgang (${u.format(n.ratio)}).${n.sufficient ? "" : " Vorläufig: noch zu wenige Beobachtungstage."}`,
				(n.allowed_windows ?? []).map((e) => `Freigabe ${e.start}–${e.end}`).join("; "),
				(n.planned_runs ?? []).map((e) => `Geplantes Vorwärmen ${e.date} ${e.start}–${e.end}`).join("; "),
				(n.actual_runs ?? []).map(f).join("; ")
			].filter(Boolean).join(" ");
		}
		function f(e) {
			let t = e.today ? "heute" : (/* @__PURE__ */ new Date(`${e.date}T12:00:00`)).toLocaleDateString("de-DE", {
				day: "2-digit",
				month: "2-digit"
			});
			return e.running ? `Zirkulation ${t} seit ${e.start} · läuft` : `Zirkulation ${t} ${e.start}–${e.end}`;
		}
		function p(e, n, r) {
			let i = n, o = r;
			if (e.key === "ArrowRight") o = Math.min(47, r + 1);
			else if (e.key === "ArrowLeft") o = Math.max(0, r - 1);
			else if (e.key === "ArrowDown") i = Math.min(t.data.rows.length - 1, n + 1);
			else if (e.key === "ArrowUp") i = Math.max(0, n - 1);
			else if (e.key === "Home") o = 0, e.ctrlKey && (i = 0);
			else if (e.key === "End") o = 47, e.ctrlKey && (i = t.data.rows.length - 1);
			else return;
			e.preventDefault(), a.value = {
				row: i,
				slot: o
			};
			let s = e.currentTarget.closest("table");
			Cn(() => s?.querySelector(`button[data-row="${i}"][data-slot="${o}"]`)?.focus());
		}
		return (t, u) => (W(), G("section", Xc, [
			K("div", Zc, [u[3] ||= K("h3", null, "Dein Warmwasser-Rhythmus", -1), K("span", null, "Letzte " + O(e.data.retention_days) + " Tage", 1)]),
			u[18] ||= K("p", { class: "subtle" }, "Die Farbsättigung zeigt stufenlos den Anteil beobachteter Tage mit erkanntem Zapfvorgang je halber Stunde.", -1),
			e.data.planning ? (W(), G("p", Qc, [J(O(e.data.planning.mode === "monitoring" ? "Planungsvorschau im Monitoring · automatische Schaltbefehle sind ausgeschaltet." : "Planung der nächsten " + e.data.planning.horizon_days + " Tage · Ausführung bei gültigen Live-Werten und freigegebener Steuerung."), 1), e.data.planning.vacation_active ? (W(), G(H, { key: 0 }, [J(" Das Urlaubsprofil bestimmt die dargestellten Freigaben.")], 64)) : Y("", !0)])) : Y("", !0),
			e.data.observed_dates ? Y("", !0) : (W(), G("p", $c, "Noch keine ausreichenden Beobachtungen vorhanden. Vorhandene HA-Historie wird zum Lernstart eingelesen. Vorhandene Lücken werden nicht als „kein Verbrauch“ gewertet.")),
			K("div", el, [u[7] ||= K("span", { class: "view-label" }, "ENTNAHMEN PRO HALBER STUNDE", -1), K("div", tl, [
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[0] ||= (e) => n.value = e,
					type: "checkbox"
				}, null, 512), [[uo, n.value]]), u[4] ||= J("Freigaben", -1)]),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[1] ||= (e) => r.value = e,
					type: "checkbox"
				}, null, 512), [[uo, r.value]]), u[5] ||= J("Vorwärmen", -1)]),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[2] ||= (e) => i.value = e,
					type: "checkbox"
				}, null, 512), [[uo, i.value]]), u[6] ||= J("Zirkulationen", -1)])
			])]),
			K("div", nl, [K("table", null, [
				u[9] ||= K("caption", { class: "visually-hidden" }, "Zapfvorgänge nach Wochentag und halber Stunde", -1),
				K("thead", null, [K("tr", null, [u[8] ||= K("th", { scope: "col" }, "Tag", -1), (W(), G(H, null, B(48, (e) => K("th", {
					key: e,
					scope: "col"
				}, [(e - 1) % 6 == 0 ? (W(), G("span", rl, O(l(e - 1)), 1)) : (W(), G("span", il, O(l(e - 1)), 1))])), 64))])]),
				K("tbody", null, [(W(!0), G(H, null, B(e.data.rows, (e, t) => (W(), G("tr", { key: e.key }, [K("th", al, O(c[e.key]), 1), (W(!0), G(H, null, B(e.cells, (s, c) => (W(), G("td", { key: c }, [K("button", {
					type: "button",
					class: D(["heat-cell", {
						"no-data": s.ratio === null,
						provisional: s.ratio !== null && !s.sufficient
					}]),
					"data-row": t,
					"data-slot": c,
					tabindex: a.value.row === t && a.value.slot === c ? 0 : -1,
					onFocus: (e) => a.value = {
						row: t,
						slot: c
					},
					onKeydown: (e) => p(e, t, c),
					style: he(s.ratio === null ? void 0 : { "--usage": s.ratio }),
					title: d(e.key, c, s),
					"aria-label": d(e.key, c, s),
					onClick: (t) => o.value = {
						row: e.key,
						slot: c
					}
				}, [
					(W(!0), G(H, null, B(n.value ? s.allowed_windows ?? [] : [], (e, t) => (W(), G("span", {
						key: `allowed-${t}`,
						class: "allowed-window",
						"aria-hidden": "true",
						style: he({
							left: e.offset + "%",
							width: e.width + "%"
						})
					}, null, 4))), 128)),
					(W(!0), G(H, null, B(r.value ? s.planned_runs ?? [] : [], (e, t) => (W(), G("span", {
						key: `planned-${t}`,
						class: "planned-run",
						"aria-hidden": "true",
						style: he({
							left: e.offset + "%",
							width: e.width + "%"
						})
					}, null, 4))), 128)),
					(W(!0), G(H, null, B(i.value ? s.actual_runs ?? [] : [], (e, t) => (W(), G("span", {
						key: `actual-${t}`,
						class: D(["actual-run", {
							today: e.today,
							past: !e.today,
							running: e.running
						}]),
						"aria-hidden": "true",
						style: he({ left: `clamp(4px, ${e.offset}%, calc(100% - 4px))` })
					}, null, 6))), 128))
				], 46, ol)]))), 128))]))), 128))])
			])]),
			K("div", sl, [
				u[12] ||= K("span", {
					class: "usage-scale",
					role: "img",
					"aria-label": "Entnahmequote: stufenlos von 0 bis 100 Prozent"
				}, [
					K("span", null, "0 %"),
					K("i", {
						class: "usage-gradient",
						"aria-hidden": "true"
					}),
					K("span", null, "100 %")
				], -1),
				u[13] ||= K("span", null, [K("i", {
					class: "no-data",
					"aria-hidden": "true"
				}), J("Keine Messbasis")], -1),
				u[14] ||= K("span", null, [K("i", {
					class: "legend-provisional provisional",
					"aria-hidden": "true"
				}), J("Vorläufig")], -1),
				e.data.planning ? (W(), G(H, { key: 0 }, [u[10] ||= K("span", null, [K("i", {
					class: "legend-allowed",
					"aria-hidden": "true"
				}), J("Freigabezeit")], -1), u[11] ||= K("span", null, [K("i", {
					class: "legend-planned",
					"aria-hidden": "true"
				}), J("Geplantes Vorwärmen")], -1)], 64)) : Y("", !0),
				u[15] ||= K("span", null, [K("i", {
					class: "legend-run today",
					"aria-hidden": "true"
				}), J("Zirkulation heute")], -1),
				u[16] ||= K("span", null, [K("i", {
					class: "legend-run past",
					"aria-hidden": "true"
				}), J("Zirkulation letzte 6 Tage")], -1)
			]),
			K("p", cl, O(s.value), 1),
			K("details", ll, [u[17] ||= K("summary", null, "Wie wird die Heatmap berechnet?", -1), K("p", ul, "Ein Tag zählt pro Zelle ab " + O(e.data.minimum_coverage_minutes) + " Minuten gültiger Messungen bei ausgeschalteter Pumpe. Ab " + O(e.data.minimum_observed_days) + " Tagen gilt die Messbasis als ausreichend. Sonntage und konfigurierte Feiertage werden gemeinsam gezählt; jeder Kalendertag zählt einmal.", 1)]),
			e.data.calendar_enabled ? Y("", !0) : (W(), G("p", dl, "Feiertage sind noch nicht konfiguriert. Land und Bundesland/Region unter „Konfigurieren → Feiertagskalender“ auswählen."))
		]));
	}
}), pl = {
	class: "history-status",
	"aria-label": "Historie und Lernplanung"
}, ml = { role: "status" }, hl = {
	key: 0,
	class: "calendar-hint"
}, gl = ["disabled"], _l = {
	key: 1,
	role: "status"
}, vl = {
	key: 2,
	role: "alert",
	class: "error"
}, yl = /* @__PURE__ */ z({
	__name: "HistoryStatus",
	props: {
		entry: {},
		importHistory: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!1), r = /* @__PURE__ */ P(""), i = /* @__PURE__ */ P(""), a = {
			idle: "Die Lernbasis wird aus Live-Messungen aufgebaut.",
			loading: "HA-Historie wird eingelesen",
			complete: "HA-Historie eingelesen",
			unavailable: "HA-Recorder ist nicht verfügbar. Die Integration lernt aus Live-Messungen.",
			error: "HA-Historie konnte nicht vollständig eingelesen werden. Live-Messungen werden weiter ausgewertet."
		}, o = Z(() => a[t.entry.history_import?.state ?? "idle"]), s = Z(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE") : null);
		async function c() {
			if (!(n.value || t.entry.history_import?.state === "loading")) {
				n.value = !0, r.value = "", i.value = "";
				try {
					if (!t.importHistory) throw Error("unavailable");
					await t.importHistory(t.entry.entry_id), i.value = "Historienimport angefordert.";
				} catch {
					r.value = "Historienimport konnte nicht gestartet werden. Recorder, Verbindung und Administratorrechte prüfen.";
				} finally {
					n.value = !1;
				}
			}
		}
		return (t, a) => (W(), G("section", pl, [
			a[0] ||= K("h3", null, "Historie und Lernplanung", -1),
			K("p", ml, [J(O(o.value), 1), e.entry.history_import && ["loading", "complete"].includes(e.entry.history_import.state) ? (W(), G(H, { key: 0 }, [J(" · " + O(e.entry.history_import.days) + "/28 Tage geprüft · " + O(e.entry.history_import.events) + " zusätzliche Lernereignisse", 1)], 64)) : Y("", !0)]),
			e.entry.history_import?.assumed_pump_off ? (W(), G("p", hl, "Bei fehlenden historischen Pumpenaufzeichnungen wurde „Pumpe aus“ angenommen. Die daraus gelernten Muster bitte anhand der Heatmap prüfen.")) : Y("", !0),
			K("p", null, [K("strong", null, O(s.value ? "Nächster Muster-Vorschlag: " + s.value : "Noch kein freigegebener Musterstart mit ausreichender Messbasis."), 1)]),
			a[1] ||= K("p", { class: "hint" }, "Zum Vorwärmen braucht ein Zeitabschnitt mindestens drei ausreichend beobachtete Tage und Entnahmen an mindestens 60 % dieser Tage. Es gelten Freigabezeiten, Laufzeit und Tageslimit sowie mindestens 20 Minuten Abstand zwischen Starts. Schaltbefehle sind nur bei „Steuerung aktiv“ freigegeben.", -1),
			K("button", {
				type: "button",
				disabled: n.value || e.entry.history_import?.state === "loading",
				onClick: c
			}, O(n.value || e.entry.history_import?.state === "loading" ? "Historienimport läuft …" : "HA-Historie erneut einlesen"), 9, gl),
			i.value ? (W(), G("p", _l, O(i.value), 1)) : Y("", !0),
			r.value ? (W(), G("p", vl, O(r.value), 1)) : Y("", !0)
		]));
	}
}), bl = { class: "dialog-head" }, xl = /* @__PURE__ */ z({
	__name: "HistoryDialog",
	props: {
		entry: {},
		importHistory: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ P(), i = document.activeElement;
		return Sr(() => r.value?.showModal()), wr(() => {
			r.value?.close(), i?.focus();
		}), (t, i) => (W(), G("dialog", {
			ref_key: "dialog",
			ref: r,
			class: "history-dialog",
			"aria-label": "Historie und Lernplanung",
			onCancel: i[1] ||= bo((e) => n("close"), ["prevent"]),
			onClick: i[2] ||= (e) => {
				e.target === r.value && n("close");
			}
		}, [K("div", bl, [i[3] ||= K("span", { class: "eyebrow" }, "DEINE LERNBASIS", -1), K("button", {
			class: "icon-button",
			"aria-label": "Dialog schließen",
			onClick: i[0] ||= (e) => n("close")
		}, [q($, { name: "close" })])]), q(yl, {
			entry: e.entry,
			"import-history": e.importHistory
		}, null, 8, ["entry", "import-history"])], 544));
	}
}), Sl = { class: "system-card" }, Cl = { class: "system-label" }, wl = { class: "status-illustration" }, Tl = { class: "status-copy" }, El = { class: "status-label" }, Dl = { class: "status-action" }, Ol = { class: "next-time" }, kl = {
	key: 0,
	class: "info-note vacation-status"
}, Al = { class: "metrics" }, jl = { class: "metric surface" }, Ml = { class: "metric-label" }, Nl = { key: 0 }, Pl = { class: "metric-foot" }, Fl = { class: "metric surface" }, Il = { class: "metric-label" }, Ll = { key: 0 }, Rl = { class: "metric-foot" }, zl = { class: "metric surface start-quota" }, Bl = { class: "metric-label" }, Vl = { class: "metric-foot" }, Hl = { class: "metric surface" }, Ul = { class: "metric-label" }, Wl = { class: "bottom-grid" }, Gl = { class: "surface plan-card" }, Kl = { class: "card-head" }, ql = { class: "subtle" }, Jl = {
	key: 0,
	class: "timeline"
}, Yl = {
	key: 1,
	class: "empty-plan"
}, Xl = { class: "surface learn-card" }, Zl = { class: "card-head" }, Ql = { class: "learn-row" }, $l = { class: "small-tag" }, eu = { class: "calendar-summary" }, tu = /* @__PURE__ */ z({
	__name: "WarmwasserDashboard",
	props: {
		entry: {},
		importHistory: {}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!1), r = {
			learned_schedule: "Vorausschauendes Vorwärmen",
			cooldown: "Wartezeit zwischen Starts",
			outside_schedule: "Außerhalb der Freigabezeiten",
			waiting_for_demand: "Steuerung aktiv · wartet auf Bedarf",
			calendar_unavailable: "Feiertagskalender nicht verfügbar",
			control_failed: "Steuerung gestört",
			monitoring: "Monitoring",
			started: "Pumpe gestartet",
			demand_event: "Pumpe gestartet",
			pump_entity_missing: "Pumpenschalter fehlt",
			pump_unreachable: "Pumpenfehler · Steuerung pausiert",
			fresh_flow_value_missing: "Frische Temperaturwerte fehlen",
			pump_state_unknown: "Pumpenzustand unbekannt",
			daily_limit_reached: "Startlimit erreicht",
			no_draw_event: "Kein Zapfvorgang",
			pump_already_running: "Pumpe läuft"
		}, i = Z(() => r[t.entry.reason] || "Status unbekannt"), a = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }), o = (e) => e?.value == null || e.stale ? "—" : a.format(e.value), s = Z(() => ({
			on: "Läuft",
			off: "Aus",
			unknown: "Unbekannt"
		})[t.entry.pump.state] || "Unbekannt"), c = Z(() => t.entry.next_start ? new Date(t.entry.next_start).toLocaleString("de-DE", {
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		}) : "Noch kein Vorschlag"), l = Z(() => t.entry.pump_until ? new Date(t.entry.pump_until).toLocaleString("de-DE", {
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		}) : null), u = Z(() => t.entry.heatmap?.planning?.starts?.slice(0, 3) ?? []), d = (e) => new Date(e).toLocaleString("de-DE", {
			weekday: "short",
			hour: "2-digit",
			minute: "2-digit"
		});
		return (t, r) => (W(), G("article", Sl, [
			K("p", Cl, O(e.entry.title), 1),
			K("section", { class: D(["surface status-banner", {
				warning: e.entry.status_level === "warning",
				"error-state": e.entry.status_level === "error",
				monitor: !e.entry.enabled
			}]) }, [
				K("div", wl, [q($, { name: e.entry.status_level === "normal" ? e.entry.enabled ? "pump" : "eye" : "warning" }, null, 8, ["name"])]),
				K("div", Tl, [
					K("span", El, [r[2] ||= K("i", { class: "status-dot" }, null, -1), J(O(i.value), 1)]),
					K("h3", null, "Zirkulationspumpe · " + O(s.value), 1),
					K("p", null, O(e.entry.enabled ? "Steuerfreigabe ist gesetzt." : "Monitoring: Die Messwertbeobachtung schaltet die Pumpe nicht.") + " Bedarfsautomatik: " + O(e.entry.demand_automation ? "freigegeben" : "ausgeschaltet") + ".", 1)
				]),
				K("div", Dl, [K("small", null, O(l.value ? "Bestätigte Endzeit des laufenden Laufs" : e.entry.enabled ? "Nächster Muster-Vorschlag" : "Planungsvorschau · keine Ausführung"), 1), K("span", Ol, O(l.value ?? c.value), 1)])
			], 2),
			e.entry.settings.vacation_active ? (W(), G("p", kl, [q($, { name: "sun" }), r[3] ||= J("Urlaubsprofil aktiv · ersetzt den Wochen- und Feiertagsplan.", -1)])) : Y("", !0),
			K("div", Al, [
				K("section", jl, [
					K("div", Ml, [r[4] ||= J("Vorlauf", -1), q($, { name: "thermo" })]),
					K("strong", null, [J(O(o(e.entry.flow)), 1), e.entry.flow?.value != null && !e.entry.flow.stale ? (W(), G("small", Nl, O(e.entry.flow.unit), 1)) : Y("", !0)]),
					K("span", Pl, O(e.entry.flow?.stale ? "Messwert veraltet" : e.entry.flow?.name || "Nicht konfiguriert"), 1)
				]),
				K("section", Fl, [
					K("div", Il, [r[5] ||= J("Warmwasserpuffer", -1), q($, { name: "drop" })]),
					K("strong", null, [J(O(o(e.entry.buffer)), 1), e.entry.buffer?.value != null && !e.entry.buffer.stale ? (W(), G("small", Ll, O(e.entry.buffer.unit), 1)) : Y("", !0)]),
					K("span", Rl, O(e.entry.buffer?.stale ? "Messwert veraltet" : e.entry.buffer?.name || "Nicht konfiguriert"), 1)
				]),
				K("section", zl, [
					K("div", Bl, [r[6] ||= J("Starts heute", -1), q($, { name: "pump" })]),
					K("strong", null, [J(O(e.entry.daily_starts), 1), K("small", null, "von " + O(e.entry.max_starts) + " genutzt", 1)]),
					K("span", Vl, O(e.entry.remaining_starts > 0 ? `Noch ${e.entry.remaining_starts} ${e.entry.remaining_starts === 1 ? "Start" : "Starts"} verfügbar` : "Tageslimit erreicht · ab Mitternacht wieder frei"), 1)
				]),
				K("section", Hl, [
					K("div", Ul, [r[7] ||= J("Laufzeit pro Start", -1), q($, { name: "clock" })]),
					K("strong", null, [J(O(F(a).format(e.entry.runtime_seconds / 60)), 1), r[8] ||= K("small", null, "min", -1)]),
					r[9] ||= K("span", { class: "metric-foot" }, "Innerhalb deiner Freigaben", -1)
				])
			]),
			e.entry.heatmap ? (W(), Pi(fl, {
				key: 1,
				data: e.entry.heatmap
			}, null, 8, ["data"])) : Y("", !0),
			K("div", Wl, [K("section", Gl, [
				K("div", Kl, [K("h3", null, O(e.entry.enabled ? "Als Nächstes geplant" : "Deine Planungsvorschau"), 1), q(F(Os), {
					class: "text-button",
					to: "/settings"
				}, {
					default: In(() => [r[10] ||= J("Zeitplan bearbeiten ", -1), q($, { name: "arrow" })]),
					_: 1
				})]),
				K("p", ql, O(e.entry.enabled ? "Ausführung bei gültigen Live-Werten und freigegebener Steuerung." : "Auch im Monitoring sichtbar · ohne automatische Starts."), 1),
				u.value.length ? (W(), G("div", Jl, [(W(!0), G(H, null, B(u.value, (e, t) => (W(), G("div", {
					key: e.at,
					class: D(["timeline-item", { next: t === 0 }])
				}, [
					r[11] ||= K("i", { class: "timeline-point" }, null, -1),
					K("strong", null, O(d(e.at)), 1),
					r[12] ||= K("span", null, "Vorwärmen", -1)
				], 2))), 128))])) : (W(), G("p", Yl, "Noch kein freigegebener Musterstart mit ausreichender Messbasis."))
			]), K("section", Xl, [
				K("div", Zl, [r[14] ||= K("h3", null, "Ein System, das dazulernt.", -1), K("button", {
					class: "text-button",
					onClick: r[0] ||= (e) => n.value = !0
				}, [r[13] ||= J("Lernbasis ansehen ", -1), q($, { name: "arrow" })])]),
				K("div", Ql, [K("strong", null, [J(O(e.entry.heatmap?.observed_dates ?? 0) + " ", 1), r[15] ||= K("small", null, "Tage beobachtet", -1)]), K("span", $l, O(e.entry.learning_ready ? "Lernbasis ausreichend" : "Messdaten werden gesammelt"), 1)]),
				K("p", null, O(e.entry.sample_size) + " erkannte Ereignisse · Erkennungsschwelle " + O(F(a).format(e.entry.threshold)) + " °C/min", 1),
				K("p", eu, "Feiertagskalender: " + O(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
			])]),
			n.value ? (W(), Pi(xl, {
				key: 2,
				entry: e.entry,
				"import-history": e.importHistory,
				onClose: r[1] ||= (e) => n.value = !1
			}, null, 8, ["entry", "import-history"])) : Y("", !0)
		]));
	}
}), nu = {
	class: "page",
	id: "overview"
}, ru = {
	key: 0,
	class: "error",
	role: "alert"
}, iu = {
	key: 1,
	class: "surface empty",
	role: "status"
}, au = {
	key: 0,
	class: "surface empty"
}, ou = /* @__PURE__ */ z({
	__name: "DashboardView",
	props: {
		state: {},
		importHistory: {}
	},
	emits: ["refresh"],
	setup(e) {
		return (t, n) => (W(), G("main", nu, [
			n[1] ||= K("h1", { class: "visually-hidden" }, "Übersicht", -1),
			n[2] ||= K("section", { class: "intro" }, [K("div", null, [
				K("span", { class: "eyebrow" }, "WARMWASSER ZU HAUSE"),
				K("h2", null, "Dein Warmwasser im Blick."),
				K("p", { class: "subtext" }, "Dein Alltag als Taktgeber. Dein System lernt mit.")
			])], -1),
			e.state.error ? (W(), G("div", ru, [J(O(e.state.error) + " ", 1), K("button", {
				class: "secondary-button",
				onClick: n[0] ||= (e) => t.$emit("refresh")
			}, "Erneut versuchen")])) : e.state.loading && !e.state.entries.length ? (W(), G("p", iu, "Die Betriebsdaten werden aus Home Assistant geladen …")) : (W(), G(H, { key: 2 }, [e.state.entries.length ? Y("", !0) : (W(), G("p", au, "Keine geladene Warmwasser-Zirkulation gefunden. Die Integration unter „Geräte & Dienste“ einrichten.")), (W(!0), G(H, null, B(e.state.entries, (t) => (W(), Pi(tu, {
				key: t.entry_id,
				entry: t,
				"import-history": e.importHistory
			}, null, 8, ["entry", "import-history"]))), 128))], 64))
		]));
	}
}), su = ["aria-busy"], cu = {
	key: 0,
	class: "calendar-hint"
}, lu = {
	key: 1,
	class: "subtle"
}, uu = {
	key: 2,
	role: "status"
}, du = ["disabled"], fu = {
	key: 4,
	class: "reset-confirmation",
	role: "group",
	"aria-label": "Zurücksetzen bestätigen"
}, pu = { class: "button-group" }, mu = ["disabled"], hu = ["disabled"], gu = {
	key: 5,
	role: "status",
	class: "success-message"
}, _u = {
	key: 6,
	role: "alert",
	class: "error-message"
}, vu = /*@__PURE__*/ z({
	__name: "LearningDataSettings",
	props: {
		entry: {},
		resetLearning: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!1), r = /* @__PURE__ */ P(!1), i = /* @__PURE__ */ P(""), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ P(), s = /* @__PURE__ */ P();
		async function c() {
			n.value = !0, a.value = "", i.value = "", await Cn(), s.value?.focus();
		}
		async function l() {
			n.value = !1, i.value = "", await Cn(), o.value?.focus();
		}
		async function u() {
			if (n.value && !r.value && !t.disabled && t.resetLearning) {
				r.value = !0, i.value = "", a.value = "";
				try {
					await t.resetLearning(t.entry.entry_id), n.value = !1, a.value = "Lerndaten zurückgesetzt. Das Live-Lernen beginnt neu.", await Cn(), o.value?.focus();
				} catch {
					i.value = "Zurücksetzen konnte nicht bestätigt werden. Verbindung und Administratorrechte prüfen, Betriebsdaten aktualisieren und erneut versuchen.";
				} finally {
					r.value = !1;
				}
			}
		}
		return (t, d) => (W(), G("section", {
			class: "learning-data-settings settings-card surface",
			"aria-label": "Lerndaten verwalten",
			"aria-busy": r.value
		}, [
			d[1] ||= K("h3", null, "Lerndaten", -1),
			d[2] ||= K("p", { class: "settings-description" }, "Änderungen an Sensoren, Pumpenaktor oder Konfiguration erhalten deine Lerndaten. Wenn bisherige Muster nicht mehr zur Anlage passen, kannst du sie hier gezielt zurücksetzen.", -1),
			d[3] ||= K("p", { class: "subtle" }, "Gelöscht werden Tagesprofile und Heatmap, Lernproben, gelernte Schwelle und Importfortschritt dieses Systems. Freigabezeiten, Betriebsart, Tageszähler und die HA-Recorder-Historie bleiben erhalten.", -1),
			d[4] ||= K("p", { class: "subtle" }, "Danach beginnt das Live-Lernen neu. Auch nach einem Neustart wird alte Historie nicht automatisch erneut importiert. Über „HA-Historie erneut einlesen“ auf der Übersicht kannst du sie wieder übernehmen.", -1),
			e.entry.settings.mode === "active" ? (W(), G("p", cu, "Die Steuerung bleibt aktiv. Bedarfsstarts bleiben möglich; Musterstarts benötigen erst wieder eine ausreichende Lernbasis.")) : (W(), G("p", lu, "Monitoring bleibt aktiv: Es werden keine automatischen Schaltbefehle freigegeben.")),
			e.disabled ? (W(), G("p", uu, "Zurücksetzen ist bei unterbrochener Verbindung pausiert.")) : Y("", !0),
			n.value ? (W(), G("div", fu, [K("p", null, [K("strong", null, "Lerndaten für „" + O(e.entry.title) + "“ unwiderruflich löschen?", 1), d[0] ||= J(" Ein laufender Historienimport wird abgebrochen.", -1)]), K("div", pu, [K("button", {
				ref_key: "cancelButton",
				ref: s,
				type: "button",
				class: "secondary-button",
				disabled: r.value,
				onClick: l
			}, "Abbrechen", 8, mu), K("button", {
				type: "button",
				class: "primary-button",
				disabled: r.value || e.disabled || !e.resetLearning,
				onClick: u
			}, O(r.value ? "Wird zurückgesetzt …" : "Lerndaten endgültig löschen"), 9, hu)])])) : (W(), G("button", {
				key: 3,
				ref_key: "resetButton",
				ref: o,
				type: "button",
				class: "secondary-button",
				disabled: e.disabled || !e.resetLearning,
				onClick: c
			}, "Lerndaten zurücksetzen", 8, du)),
			a.value ? (W(), G("p", gu, O(a.value), 1)) : Y("", !0),
			i.value ? (W(), G("p", _u, O(i.value), 1)) : Y("", !0)
		], 8, su));
	}
}), yu = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, bu = /*#__PURE__*/ yu(vu, [["__scopeId", "data-v-fab8c742"]]), xu = ["aria-busy"], Su = { class: "section-heading" }, Cu = {
	key: 0,
	role: "status"
}, wu = { class: "button-group" }, Tu = ["disabled"], Eu = ["disabled"], Du = {
	key: 1,
	class: "import-confirmation",
	role: "group",
	"aria-label": "Import bestätigen"
}, Ou = { class: "subtle" }, ku = { class: "button-group" }, Au = ["disabled"], ju = ["disabled"], Mu = {
	key: 2,
	role: "status",
	class: "success-message"
}, Nu = {
	key: 3,
	role: "alert",
	class: "error-message"
}, Pu = 2097152, Fu = "warmwasser_zirkulation.backup", Iu = /*#__PURE__*/ yu(/* @__PURE__ */ z({
	__name: "BackupSettings",
	props: {
		entry: {},
		exportBackup: {},
		importBackup: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!1), r = /* @__PURE__ */ P(!1), i = /* @__PURE__ */ P(null), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ P(""), s = /* @__PURE__ */ P(), c = /* @__PURE__ */ P(), l = /* @__PURE__ */ P();
		function u() {
			a.value = "", o.value = "";
		}
		async function d() {
			if (!(n.value || t.disabled || !t.exportBackup)) {
				n.value = !0, u();
				try {
					let e = await t.exportBackup(t.entry.entry_id), n = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), r = URL.createObjectURL(n), i = document.createElement("a");
					i.href = r, i.download = `warmwasser-zirkulation-sicherung-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, i.click(), URL.revokeObjectURL(r), a.value = "Sicherung erstellt. Bewahre die Datei gut auf: Sie enthält deine Freigabezeiten und Lerndaten, aber keine Geräte.";
				} catch {
					o.value = "Die Sicherung konnte nicht erstellt werden. Verbindung und Administratorrechte prüfen und erneut versuchen.";
				} finally {
					n.value = !1;
				}
			}
		}
		function f() {
			!t.disabled && t.importBackup && s.value?.click();
		}
		async function p(e) {
			let t = e.target, n = t.files?.[0];
			if (t.value = "", !n) return;
			if (u(), i.value = null, n.size > Pu) {
				o.value = "Die Datei ist zu groß für eine Sicherung dieser Integration.";
				return;
			}
			let r;
			try {
				r = JSON.parse(await n.text());
			} catch {
				o.value = "Die Datei konnte nicht gelesen werden. Bitte eine unveränderte JSON-Sicherung wählen.";
				return;
			}
			let a = r;
			if (!a || typeof a != "object" || a.format !== Fu) {
				o.value = "Diese Datei ist keine Sicherung der Warmwasser-Zirkulation.";
				return;
			}
			let s = a.learning?.days, c = a.learning?.learning_samples;
			i.value = {
				name: n.name,
				payload: r,
				exportedAt: typeof a.exported_at == "string" ? a.exported_at : null,
				days: s && typeof s == "object" ? Object.keys(s).length : 0,
				samples: Array.isArray(c) ? c.length : 0
			}, await Cn(), l.value?.focus();
		}
		async function m() {
			i.value = null, u(), await Cn(), c.value?.focus();
		}
		async function h() {
			if (i.value && !r.value && !t.disabled && t.importBackup) {
				r.value = !0, u();
				try {
					await t.importBackup(t.entry.entry_id, i.value.payload), i.value = null, a.value = "Sicherung übernommen. Die Steuerung steht auf „Nur Monitoring“. Prüfe die Freigabezeiten und schalte die Automatik bei Bedarf wieder ein.", await Cn(), c.value?.focus();
				} catch (e) {
					let t = e?.code;
					o.value = t === "invalid_backup" ? "Die Sicherung enthält ungültige Werte und wurde nicht übernommen. Deine bisherigen Daten bleiben erhalten." : t === "import_busy" ? "Gerade läuft ein Zurücksetzen oder Import. Bitte kurz warten und erneut versuchen." : "Die Sicherung konnte nicht übernommen werden. Verbindung und Administratorrechte prüfen. Deine bisherigen Daten bleiben erhalten.";
				} finally {
					r.value = !1;
				}
			}
		}
		function g(e) {
			let t = e ? new Date(e) : null;
			return t && !Number.isNaN(t.getTime()) ? t.toLocaleString("de-DE", {
				dateStyle: "medium",
				timeStyle: "short"
			}) : "unbekannt";
		}
		return (t, u) => (W(), G("section", {
			class: "backup-settings settings-card surface",
			"aria-label": "Sichern und übertragen",
			"aria-busy": n.value || r.value
		}, [
			K("div", Su, [q($, { name: "download" }), u[1] ||= K("h3", null, "Sichern & Übertragen", -1)]),
			u[5] ||= K("p", { class: "settings-description" }, "Exportiere Freigabezeiten, Betriebsgrenzen und Lerndaten in eine Datei. Mit ihr startet eine neue Installation direkt mit deinen gelernten Mustern.", -1),
			u[6] ||= K("p", { class: "subtle" }, "Enthalten sind Wochenplan, Urlaubsprofil, Laufzeit, Tageslimit, Tagesprofile der Heatmap, Lernproben und die gelernte Schwelle. Nicht enthalten sind Sensoren, Pumpe, Region und Tageszähler – diese richtest du in der neuen Installation ein.", -1),
			e.disabled ? (W(), G("p", Cu, "Sichern und Wiederherstellen sind pausiert, solange die Verbindung unterbrochen ist oder ungespeicherte Änderungen vorliegen.")) : Y("", !0),
			K("div", wu, [K("button", {
				type: "button",
				class: "secondary-button",
				disabled: e.disabled || n.value || !e.exportBackup,
				onClick: d
			}, [q($, { name: "download" }), J(O(n.value ? "Sicherung wird erstellt …" : "Sicherung herunterladen"), 1)], 8, Tu), i.value ? Y("", !0) : (W(), G("button", {
				key: 0,
				ref_key: "chooseButton",
				ref: c,
				type: "button",
				class: "secondary-button",
				disabled: e.disabled || r.value || !e.importBackup,
				onClick: f
			}, [q($, { name: "upload" }), u[2] ||= J("Sicherung importieren …", -1)], 8, Eu))]),
			K("input", {
				ref_key: "fileInput",
				ref: s,
				class: "visually-hidden",
				type: "file",
				accept: "application/json,.json",
				tabindex: "-1",
				"aria-label": "Sicherungsdatei auswählen",
				onInput: u[0] ||= bo(() => {}, ["stop"]),
				onChange: bo(p, ["stop"])
			}, null, 544),
			i.value ? (W(), G("div", Du, [
				K("p", null, [K("strong", null, "Sicherung „" + O(i.value.name) + "“ in „" + O(e.entry.title) + "“ übernehmen?", 1)]),
				K("p", Ou, "Erstellt " + O(g(i.value.exportedAt)) + " · " + O(i.value.days) + " Tagesprofile · " + O(i.value.samples) + " Lernproben", 1),
				u[3] ||= K("p", null, "Freigabezeiten, Grenzen und Lerndaten dieses Systems werden ersetzt. Ein laufender Historienimport wird abgebrochen.", -1),
				u[4] ||= K("p", { class: "calendar-hint" }, "Aus Sicherheitsgründen wechselt die Steuerung auf „Nur Monitoring“. Ein von dieser Integration gestarteter Pumpenlauf wird beendet.", -1),
				K("div", ku, [K("button", {
					ref_key: "cancelButton",
					ref: l,
					type: "button",
					class: "secondary-button",
					disabled: r.value,
					onClick: m
				}, "Abbrechen", 8, Au), K("button", {
					type: "button",
					class: "primary-button",
					disabled: r.value || e.disabled || !e.importBackup,
					onClick: h
				}, O(r.value ? "Wird übernommen …" : "Sicherung übernehmen"), 9, ju)])
			])) : Y("", !0),
			a.value ? (W(), G("p", Mu, O(a.value), 1)) : Y("", !0),
			o.value ? (W(), G("p", Nu, O(o.value), 1)) : Y("", !0)
		], 8, xu));
	}
}), [["__scopeId", "data-v-04355896"]]), Lu = {
	class: "control-settings settings-layout",
	"aria-label": "Zirkulation konfigurieren"
}, Ru = {
	class: "settings-nav",
	"aria-label": "Einstellungsbereiche"
}, zu = ["aria-current", "onClick"], Bu = ["disabled"], Vu = { class: "section-heading" }, Hu = { class: "schedule-actions" }, Uu = ["data-day"], Wu = ["aria-expanded", "onClick"], Gu = { class: "day-name" }, Ku = { class: "day-chips" }, qu = {
	key: 0,
	class: "time-chip blocked-day"
}, Ju = {
	key: 0,
	class: "day-editor"
}, Yu = { class: "time-windows" }, Xu = ["onUpdate:modelValue", "aria-label"], Zu = ["onUpdate:modelValue", "aria-label"], Qu = ["aria-label", "onClick"], $u = [
	"disabled",
	"aria-label",
	"onClick"
], ed = ["disabled"], td = { class: "section-heading" }, nd = { class: "mode-grid" }, rd = ["aria-pressed", "onClick"], id = ["disabled"], ad = { class: "section-heading" }, od = { class: "setting-row" }, sd = ["aria-checked"], cd = {
	class: "vacation-fields",
	"data-day": "vacation"
}, ld = { class: "time-windows" }, ud = ["onUpdate:modelValue", "aria-label"], dd = ["onUpdate:modelValue", "aria-label"], fd = ["aria-label", "onClick"], pd = ["disabled"], md = {
	key: 0,
	class: "subtle"
}, hd = ["disabled"], gd = { class: "section-heading" }, _d = { class: "field-grid" }, vd = { class: "field" }, yd = ["max"], bd = { class: "field" }, xd = ["max"], Sd = { class: "surface settings-card" }, Cd = { class: "section-heading" }, wd = { class: "device-list" }, Td = {
	class: "secondary-button native-config-link",
	href: "/config/integrations/integration/warmwasser_zirkulation",
	title: "Das Zahnrad am gewünschten Eintrag öffnet die native Konfiguration"
}, Ed = { class: "settings-info" }, Dd = { class: "surface settings-card" }, Od = { class: "section-heading" }, kd = { class: "device-list" }, Ad = {
	key: 0,
	class: "error"
}, jd = {
	key: 1,
	class: "error",
	role: "alert"
}, Md = {
	key: 2,
	class: "error",
	role: "alert"
}, Nd = {
	key: 3,
	class: "success-message",
	role: "status"
}, Pd = { class: "save-bar" }, Fd = { class: "button-group" }, Id = ["disabled"], Ld = ["disabled"], Rd = /* @__PURE__ */ z({
	__name: "ControlSettings",
	props: {
		entry: {},
		saveSettings: {},
		resetLearning: {},
		exportBackup: {},
		importBackup: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = (e) => JSON.parse(JSON.stringify(e)), r = /* @__PURE__ */ P(n(t.entry.settings)), i = /* @__PURE__ */ P(String(t.entry.runtime_seconds / 60)), a = /* @__PURE__ */ P(t.entry.max_starts), o = /* @__PURE__ */ P(t.entry.settings_revision), s = /* @__PURE__ */ P(!1), c = /* @__PURE__ */ P(!1), l = /* @__PURE__ */ P(""), u = /* @__PURE__ */ P(""), d = /* @__PURE__ */ P("schedule"), f = /* @__PURE__ */ P("mon"), p = Z(() => o.value !== t.entry.settings_revision), m = Z(() => (t.entry.runtime_max_seconds ?? 86400) / 60), h = [
			["mon", "Montag"],
			["tue", "Dienstag"],
			["wed", "Mittwoch"],
			["thu", "Donnerstag"],
			["fri", "Freitag"],
			["sat", "Samstag"],
			["sun_holiday", "Sonn-/Feiertage"]
		];
		Hn(() => t.entry.settings_revision, () => {
			!s.value && !c.value && g();
		});
		function g() {
			r.value = n(t.entry.settings), o.value = t.entry.settings_revision, i.value = String(t.entry.runtime_seconds / 60), a.value = t.entry.max_starts, s.value = !1, l.value = "", u.value = "";
		}
		function _() {
			s.value = !0, l.value = "", u.value = "";
		}
		function v(e) {
			e.length < 12 && (e.push({
				start: "06:00",
				end: "08:00"
			}), _());
		}
		function y(e, t) {
			e.splice(t, 1), _();
		}
		function b() {
			for (let e of [
				"tue",
				"wed",
				"thu",
				"fri"
			]) r.value.schedule[e] = r.value.schedule.mon.map((e) => ({ ...e }));
			_();
		}
		async function x() {
			if (c.value || p.value || t.disabled) return;
			let e = Number(i.value), f = Number(a.value);
			if (!Number.isFinite(e) || e < 1 / 60 || e > m.value || !Number.isInteger(f) || f < 1 || f > (t.entry.max_daily_starts ?? 100)) d.value = "operation", u.value = "Laufzeit und Tageslimit prüfen. Die Laufzeit muss mindestens eine Sekunde betragen und innerhalb der angegebenen Grenzen liegen.";
			else {
				c.value = !0, u.value = "", l.value = "";
				try {
					if (!t.saveSettings) throw Error("unavailable");
					await t.saveSettings(t.entry.entry_id, {
						...n(r.value),
						runtime_seconds: Math.round(e * 60),
						max_starts: f
					}, o.value), s.value = !1, g(), l.value = "Konfiguration gespeichert.";
				} catch (e) {
					let t = e?.code;
					u.value = t === "invalid_settings" ? "Zeitfenster prüfen: gültige Uhrzeiten, von vor bis und keine Überschneidungen. Auch Laufzeit und Tageslimit müssen innerhalb ihrer Grenzen liegen." : t === "settings_conflict" ? "Die Konfiguration wurde inzwischen geändert. Gespeicherten Stand neu laden." : "Speichern oder Bestätigung fehlgeschlagen. Verbindung und Administratorrechte prüfen. Die Eingaben bleiben erhalten.";
				} finally {
					c.value = !1;
				}
			}
		}
		return (t, n) => (W(), G("section", Lu, [K("aside", Ru, [(W(), G(H, null, B([
			{
				key: "schedule",
				label: "Freigabezeiten",
				icon: "calendar"
			},
			{
				key: "operation",
				label: "Betrieb & Urlaub",
				icon: "sliders"
			},
			{
				key: "devices",
				label: "Sensoren & Region",
				icon: "link"
			},
			{
				key: "learning",
				label: "Lerndaten",
				icon: "refresh"
			},
			{
				key: "backup",
				label: "Sichern & Übertragen",
				icon: "download"
			}
		], (e) => K("button", {
			key: e.key,
			type: "button",
			class: D({ active: d.value === e.key }),
			"aria-current": d.value === e.key ? "page" : void 0,
			onClick: (t) => d.value = e.key
		}, [q($, { name: e.icon }, null, 8, ["name"]), J(O(e.label), 1)], 10, zu)), 64)), n[4] ||= K("p", { class: "nav-description" }, "Freigaben erlauben gezielte Starts. Die Pumpe läuft innerhalb dieser Zeiten nicht dauerhaft.", -1)]), K("form", {
			class: "settings-content",
			novalidate: "",
			onSubmit: bo(x, ["prevent"]),
			onInput: _,
			onChange: _
		}, [
			R(K("fieldset", {
				class: "settings-card surface",
				disabled: c.value || e.disabled
			}, [
				n[12] ||= K("legend", { class: "visually-hidden" }, "Wochenplan", -1),
				K("div", Vu, [q($, { name: "calendar" }), n[5] ||= K("h3", null, "Deine Freigabezeiten", -1)]),
				n[13] ||= K("p", { class: "settings-description" }, "Lege fest, wann automatisch zirkuliert werden darf. Mehrere Zeiträume pro Tag sind möglich – etwa morgens und abends. Es gilt die Home-Assistant-Zeitzone.", -1),
				K("div", Hu, [n[7] ||= K("span", null, "WOCHENPLAN", -1), K("button", {
					type: "button",
					class: "text-button",
					onClick: b
				}, [n[6] ||= J("Montag auf Di–Fr übertragen ", -1), q($, { name: "arrow" })])]),
				(W(), G(H, null, B(h, ([e, t]) => K("section", {
					key: e,
					class: D(["schedule-day day", { open: f.value === e }]),
					"data-day": e
				}, [K("button", {
					class: "day-head",
					type: "button",
					"aria-expanded": f.value === e,
					onClick: (t) => f.value = f.value === e ? "" : e
				}, [
					K("span", Gu, O(t), 1),
					K("span", Ku, [(W(!0), G(H, null, B(r.value.schedule[e], (e, t) => (W(), G("span", {
						key: t,
						class: "time-chip"
					}, O(e.start) + " – " + O(e.end), 1))), 128)), r.value.schedule[e].length ? Y("", !0) : (W(), G("span", qu, "Keine Freigabe"))]),
					q($, { name: "chevron" })
				], 8, Wu), f.value === e ? (W(), G("div", Ju, [K("ul", Yu, [(W(!0), G(H, null, B(r.value.schedule[e], (i, a) => (W(), G("li", {
					key: a,
					class: "time-line"
				}, [
					K("label", null, [n[8] ||= J("Von ", -1), R(K("input", {
						"onUpdate:modelValue": (e) => i.start = e,
						type: "time",
						required: "",
						"aria-label": `${t} Abschnitt ${a + 1} von`
					}, null, 8, Xu), [[lo, i.start]])]),
					n[10] ||= K("span", { class: "dash" }, "—", -1),
					K("label", null, [n[9] ||= J("Bis ", -1), R(K("input", {
						"onUpdate:modelValue": (e) => i.end = e,
						type: "text",
						inputmode: "numeric",
						pattern: "([01][0-9]|2[0-3]):[0-5][0-9]|24:00",
						placeholder: "HH:MM",
						required: "",
						"aria-label": `${t} Abschnitt ${a + 1} bis`
					}, null, 8, Zu), [[lo, i.end]])]),
					K("button", {
						class: "icon-button",
						type: "button",
						"aria-label": `${t} Abschnitt ${a + 1} entfernen`,
						onClick: (t) => y(r.value.schedule[e], a)
					}, [q($, { name: "trash" })], 8, Qu)
				]))), 128))]), K("button", {
					class: "add-window",
					type: "button",
					disabled: r.value.schedule[e].length >= 12,
					"aria-label": `${t} Zeitraum hinzufügen`,
					onClick: (t) => v(r.value.schedule[e])
				}, [q($, { name: "plus" }), n[11] ||= J("Zeitraum hinzufügen", -1)], 8, $u)])) : Y("", !0)], 10, Uu)), 64)),
				n[14] ||= K("p", { class: "settings-info" }, "Sonn- und Feiertage verwenden dieselben Zeitfenster. Maximal zwölf Abschnitte pro Tag, Ende bis 24:00. Ein kompletter Lauf muss in einen Abschnitt passen.", -1)
			], 8, Bu), [[Oa, d.value === "schedule"]]),
			R(K("div", null, [
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[17] ||= K("legend", { class: "visually-hidden" }, "Betriebsart", -1),
					K("div", td, [q($, { name: "sliders" }), n[15] ||= K("h3", null, "Betriebsart", -1)]),
					n[18] ||= K("p", { class: "settings-description" }, "Du entscheidest, ob dein System beobachtet oder die Zirkulation übernimmt.", -1),
					K("div", nd, [(W(), G(H, null, B([{
						key: "monitoring",
						label: "Nur Monitoring",
						icon: "eye",
						description: "Beobachten und lernen. Die Planung bleibt sichtbar, automatische Starts sind aus."
					}, {
						key: "active",
						label: "Automatische Steuerung",
						icon: "play",
						description: "Bei Bedarf und vor gelernten Entnahmezeiten vorwärmen – innerhalb deiner Freigaben."
					}], (e) => K("button", {
						key: e.key,
						type: "button",
						class: D(["mode-option", { selected: r.value.mode === e.key }]),
						"aria-pressed": r.value.mode === e.key,
						onClick: (t) => {
							r.value.mode = e.key, _();
						}
					}, [
						n[16] ||= K("span", { class: "radio-circle" }, null, -1),
						q($, { name: e.icon }, null, 8, ["name"]),
						K("strong", null, O(e.label), 1),
						K("p", null, O(e.description), 1)
					], 10, rd)), 64))]),
					n[19] ||= K("p", { class: "settings-info" }, "Beim Wechsel ins Monitoring wird ein von dieser Integration gestarteter Lauf beendet.", -1)
				], 8, ed),
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[27] ||= K("legend", { class: "visually-hidden" }, "Urlaubsprofil", -1),
					K("div", ad, [q($, { name: "sun" }), n[20] ||= K("h3", null, "Urlaubsprofil", -1)]),
					n[28] ||= K("p", { class: "settings-description" }, "Ein eigener Tagesrhythmus für die Zeit zu Hause – oder keine Freigabe, wenn du unterwegs bist.", -1),
					K("div", od, [n[21] ||= K("div", null, [K("strong", null, "Urlaubsprofil verwenden"), K("p", null, "Ersetzt den gesamten Wochen- und Feiertagsplan, bis du es wieder ausschaltest.")], -1), K("button", {
						class: "switch",
						type: "button",
						role: "switch",
						"aria-checked": r.value.vacation_active,
						"aria-label": "Urlaubsprofil aktivieren",
						onClick: n[0] ||= (e) => {
							r.value.vacation_active = !r.value.vacation_active, _();
						}
					}, null, 8, sd)]),
					R(K("div", cd, [
						n[26] ||= K("p", { class: "subtle" }, "Diese Freigaben gelten an jedem Urlaubstag.", -1),
						K("ul", ld, [(W(!0), G(H, null, B(r.value.vacation_windows, (e, t) => (W(), G("li", {
							key: t,
							class: "time-line"
						}, [
							K("label", null, [n[22] ||= J("Von ", -1), R(K("input", {
								"onUpdate:modelValue": (t) => e.start = t,
								type: "time",
								"aria-label": `Urlaub Abschnitt ${t + 1} von`
							}, null, 8, ud), [[lo, e.start]])]),
							n[24] ||= K("span", { class: "dash" }, "—", -1),
							K("label", null, [n[23] ||= J("Bis ", -1), R(K("input", {
								"onUpdate:modelValue": (t) => e.end = t,
								type: "text",
								inputmode: "numeric",
								placeholder: "HH:MM",
								"aria-label": `Urlaub Abschnitt ${t + 1} bis`
							}, null, 8, dd), [[lo, e.end]])]),
							K("button", {
								class: "icon-button",
								type: "button",
								"aria-label": `Urlaub Abschnitt ${t + 1} entfernen`,
								onClick: (e) => y(r.value.vacation_windows, t)
							}, [q($, { name: "trash" })], 8, fd)
						]))), 128))]),
						K("button", {
							class: "add-window",
							type: "button",
							disabled: r.value.vacation_windows.length >= 12,
							"aria-label": "Urlaub Zeitraum hinzufügen",
							onClick: n[1] ||= (e) => v(r.value.vacation_windows)
						}, [q($, { name: "plus" }), n[25] ||= J("Zeitraum hinzufügen", -1)], 8, pd),
						r.value.vacation_windows.length ? Y("", !0) : (W(), G("p", md, "Keine Zeiträume: automatische Starts sind im Urlaub gesperrt."))
					], 512), [[Oa, r.value.vacation_active]])
				], 8, id),
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[32] ||= K("legend", { class: "visually-hidden" }, "Grenzen für die Automatik", -1),
					K("div", gd, [q($, { name: "clock" }), n[29] ||= K("h3", null, "Grenzen für die Automatik", -1)]),
					n[33] ||= K("p", { class: "settings-description" }, "Wähle deine Pumpenlaufzeit frei in Minuten. Dezimalwerte sind möglich; gespeichert wird sekundengenau.", -1),
					K("div", _d, [K("label", vd, [
						n[30] ||= K("span", null, "Laufzeit pro Start · Minuten", -1),
						R(K("input", {
							"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
							type: "number",
							min: 1 / 60,
							max: m.value,
							step: "any",
							inputmode: "decimal",
							"aria-label": "Pumpenlaufzeit in Minuten"
						}, null, 8, yd), [[lo, i.value]]),
						K("small", null, "1 Sekunde bis " + O(m.value.toLocaleString("de-DE")) + " Minuten", 1)
					]), K("label", bd, [n[31] ||= K("span", null, "Maximale Starts pro Tag", -1), R(K("input", {
						"onUpdate:modelValue": n[3] ||= (e) => a.value = e,
						type: "number",
						min: "1",
						max: e.entry.max_daily_starts ?? 100,
						step: "1",
						"aria-label": "Maximale Starts pro Tag"
					}, null, 8, xd), [[lo, a.value]])])]),
					n[34] ||= K("p", { class: "settings-info" }, "Änderungen gelten für künftige Starts. Ein laufender Pumpenlauf behält seine bestätigte Endzeit.", -1)
				], 8, hd)
			], 512), [[Oa, d.value === "operation"]]),
			R(K("div", null, [K("section", Sd, [
				K("div", Cd, [q($, { name: "link" }), n[35] ||= K("h3", null, "Deine Geräte", -1)]),
				n[40] ||= K("p", { class: "settings-description" }, "Sensoren und Pumpenschalter werden mit Home Assistants durchsuchbarer Geräteauswahl eingerichtet.", -1),
				K("dl", wd, [
					K("div", null, [n[36] ||= K("dt", null, "Vorlauftemperatur", -1), K("dd", null, O(e.entry.flow?.name || "Nicht konfiguriert"), 1)]),
					K("div", null, [n[37] ||= K("dt", null, "Warmwasserpuffer", -1), K("dd", null, O(e.entry.buffer?.name || "Nicht konfiguriert"), 1)]),
					K("div", null, [n[38] ||= K("dt", null, "Zirkulationspumpe", -1), K("dd", null, O(e.entry.pump.entity_id), 1)])
				]),
				K("a", Td, [n[39] ||= J("Geräte in Home Assistant auswählen ", -1), q($, { name: "arrow" })]),
				K("p", Ed, "Über das Zahnrad am Eintrag „" + O(e.entry.title) + "“ die Konfiguration öffnen.", 1)
			]), K("section", Dd, [
				K("div", Od, [q($, { name: "calendar" }), n[41] ||= K("h3", null, "Feiertage & Region", -1)]),
				n[43] ||= K("p", { class: "settings-description" }, "An gesetzlichen Feiertagen gilt derselbe Plan wie an Sonntagen.", -1),
				K("dl", kd, [K("div", null, [n[42] ||= K("dt", null, "Land / Region", -1), K("dd", null, O(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)])]),
				n[44] ||= K("p", { class: "settings-info" }, "Land und Bundesland/Region sind in derselben HA-Konfiguration änderbar.", -1)
			])], 512), [[Oa, d.value === "devices"]]),
			R(q(bu, {
				entry: e.entry,
				"reset-learning": e.resetLearning,
				disabled: e.disabled || c.value
			}, null, 8, [
				"entry",
				"reset-learning",
				"disabled"
			]), [[Oa, d.value === "learning"]]),
			R(q(Iu, {
				entry: e.entry,
				"export-backup": e.exportBackup,
				"import-backup": e.importBackup,
				disabled: e.disabled || c.value || s.value
			}, null, 8, [
				"entry",
				"export-backup",
				"import-backup",
				"disabled"
			]), [[Oa, d.value === "backup"]]),
			e.entry.reason === "pump_unreachable" ? (W(), G("p", Ad, "Pumpenfehler: Gerät und Erreichbarkeit prüfen. Erneutes Speichern quittiert den Fehler und gibt die gewählte Betriebsart wieder frei.")) : Y("", !0),
			p.value ? (W(), G("p", jd, "Die Konfiguration wurde inzwischen geändert. Deine Eingaben wurden erhalten. Vor weiteren Änderungen den gespeicherten Stand neu laden.")) : Y("", !0),
			u.value ? (W(), G("p", Md, O(u.value), 1)) : Y("", !0),
			l.value ? (W(), G("p", Nd, O(l.value), 1)) : Y("", !0),
			K("div", Pd, [K("span", { class: D(["save-caption", { dirty: s.value }]) }, [n[45] ||= K("i", { class: "status-dot" }, null, -1), J(O(s.value ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"), 1)], 2), K("div", Fd, [K("button", {
				class: "secondary-button",
				type: "button",
				disabled: c.value,
				onClick: g
			}, "Gespeicherten Stand neu laden", 8, Id), K("button", {
				class: "primary-button",
				type: "submit",
				disabled: c.value || e.disabled || p.value || !s.value && e.entry.reason !== "pump_unreachable"
			}, [q($, { name: "check" }), J(O(c.value ? "Wird gespeichert …" : "Änderungen speichern"), 1)], 8, Ld)])]),
			n[46] ||= K("p", { class: "settings-info" }, "Automatische Starts benötigen frische Messwerte, eine bestätigte Pumpe und ausreichend Freigabezeit.", -1)
		], 32)]));
	}
}), zd = {
	class: "page",
	id: "settings"
}, Bd = { class: "intro" }, Vd = {
	key: 0,
	class: "field"
}, Hd = ["value"], Ud = {
	key: 0,
	class: "error",
	role: "alert"
}, Wd = {
	key: 1,
	class: "surface empty",
	role: "status"
}, Gd = [
	{
		path: "/",
		name: "dashboard",
		component: ou
	},
	{
		path: "/settings",
		name: "settings",
		component: /* @__PURE__ */ z({
			__name: "SettingsView",
			props: {
				state: {},
				saveSettings: {},
				resetLearning: {},
				exportBackup: {},
				importBackup: {}
			},
			emits: ["refresh"],
			setup(e) {
				let t = e, n = /* @__PURE__ */ P(t.state.entries[0]?.entry_id ?? "");
				return Hn(() => t.state.entries.map((e) => e.entry_id), (e) => {
					e.includes(n.value) || (n.value = e[0] ?? "");
				}), (t, r) => (W(), G("main", zd, [
					r[4] ||= K("h1", { class: "visually-hidden" }, "Einstellungen", -1),
					K("section", Bd, [r[3] ||= K("div", null, [
						K("span", { class: "eyebrow" }, "DEIN SYSTEM. DEINE EINSTELLUNGEN."),
						K("h2", null, "So passt es zu deinem Alltag."),
						K("p", { class: "subtext" }, "Freigaben, Betriebsart und Geräte an einem Ort.")
					], -1), e.state.entries.length > 1 ? (W(), G("label", Vd, [r[2] ||= J("System", -1), R(K("select", { "onUpdate:modelValue": r[0] ||= (e) => n.value = e }, [(W(!0), G(H, null, B(e.state.entries, (e) => (W(), G("option", {
						key: e.entry_id,
						value: e.entry_id
					}, O(e.title), 9, Hd))), 128))], 512), [[po, n.value]])])) : Y("", !0)]),
					e.state.error ? (W(), G("div", Ud, [J(O(e.state.error) + " Deine Eingaben bleiben erhalten. ", 1), K("button", {
						class: "secondary-button",
						onClick: r[1] ||= (e) => t.$emit("refresh")
					}, "Erneut versuchen")])) : Y("", !0),
					e.state.entries.length ? Y("", !0) : (W(), G("p", Wd, O(e.state.loading ? "Konfiguration wird geladen …" : "Kein geladenes System verfügbar."), 1)),
					(W(!0), G(H, null, B(e.state.entries, (t) => R((W(), Pi(Rd, {
						key: t.entry_id,
						entry: t,
						"save-settings": e.saveSettings,
						"reset-learning": e.resetLearning,
						"export-backup": e.exportBackup,
						"import-backup": e.importBackup,
						disabled: !!e.state.error
					}, null, 8, [
						"entry",
						"save-settings",
						"reset-learning",
						"export-backup",
						"import-backup",
						"disabled"
					])), [[Oa, t.entry_id === n.value]])), 128))
				]));
			}
		})
	},
	{
		path: "/:pathMatch(.*)*",
		redirect: { name: "dashboard" }
	}
];
function Kd() {
	return Oc({
		history: ac(),
		routes: Gd
	});
}
// src/main.ts
var qd = "/warmwasser-zirkulation-static/panel.css";
function Jd(e) {
	try {
		let t = new URL(e, "http://localhost").searchParams.get("v");
		return t && /^[0-9a-f]{1,64}$/i.test(t) ? `${qd}?v=${t}` : qd;
	} catch {
		return qd;
	}
}
var Yd = class extends HTMLElement {
	app = null;
	#e = Jc();
	#t = null;
	set hass(e) {
		this.#e.setHass(e);
	}
	connectedCallback() {
		if (this.app) return;
		let e = this.shadowRoot ?? this.attachShadow({ mode: "open" });
		e.replaceChildren();
		let t = document.createElement("link");
		t.rel = "stylesheet", t.href = Jd(import.meta.url);
		let n = document.createElement("div");
		n.className = "panel-root", e.append(t, n), this.#t = Yc(n, () => {
			this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				detail: { open: !0 },
				bubbles: !0,
				composed: !0
			}));
		});
		let r = Kd();
		r.afterEach(() => {
			let e = n.querySelector(".panel-viewport");
			e && (e.scrollTop = 0);
		}), this.app = wo(Gc, {
			state: this.#e.state,
			saveSettings: this.#e.configure,
			importHistory: this.#e.importHistory,
			resetLearning: this.#e.resetLearning,
			exportBackup: this.#e.exportBackup,
			importBackup: this.#e.importBackup,
			onRefresh: () => void this.#e.refresh()
		}), this.app.use(r), this.app.mount(n), r.replace({ name: "dashboard" }), this.#e.connect();
	}
	disconnectedCallback() {
		this.#t?.(), this.#t = null, this.#e.disconnect(), this.app?.unmount(), this.app = null;
	}
	refresh() {
		return this.#e.refresh();
	}
	configure(e, t, n) {
		return this.#e.configure(e, t, n);
	}
	importHistory(e) {
		return this.#e.importHistory(e);
	}
	resetLearning(e) {
		return this.#e.resetLearning(e);
	}
	exportBackup(e) {
		return this.#e.exportBackup(e);
	}
	importBackup(e, t) {
		return this.#e.importBackup(e, t);
	}
};
customElements.get("warmwasser-panel") || customElements.define("warmwasser-panel", Yd);
export { Yd as WarmwasserPanel, Jd as stylesheetUrl };
