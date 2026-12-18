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
var ye = /* @__PURE__ */ e("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function be(e) {
	return !!e || e === "";
}
function xe(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Te(e[i], t[i], n);
	return r;
}
function Se(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Te(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Ce(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Se(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Te(e[r], t[r], n)) return !1;
	}
	return De(e) === De(t);
}
function we(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Te(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = v(e), i = v(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? we(e, t, n, xe) : !1 : (r = y(e), i = y(t), r || i ? !r || !i ? !1 : we(e, t, n, Ce) : String(e) === String(t))));
}
function Ee(e, t) {
	return e.findIndex((e) => Te(e, t));
}
function De(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? S(e) : String(e);
}
var Oe = (e) => !!(e && e.__v_isRef === !0), O = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? Oe(e) ? O(e.value) : JSON.stringify(e, ke, 2) : String(e), ke = (e, t) => Oe(t) ? ke(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ae(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ae(e)) } : v(t) ? Ae(t) : y(t) && !d(t) && !ee(t) ? String(t) : t, Ae = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, k, je = class {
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
function Me() {
	return k;
}
var A, Ne = /* @__PURE__ */ new WeakSet(), Pe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, k && (k.active ? k.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ne.has(this) && (Ne.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Re(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ze(this), Ve(this);
		let e = A, t = qe;
		A = this, qe = !0;
		try {
			return this.fn();
		} finally {
			He(this), A = e, qe = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ge(e);
			this.deps = this.depsTail = void 0, Ze(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ne.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ue(this) && this.run();
	}
	get dirty() {
		return Ue(this);
	}
}, Fe = 0, Ie, Le;
function Re(e, t = !1) {
	e.flags |= 8, t ? (e.next = Le, Le = e) : (e.next = Ie, Ie = e);
}
function ze() {
	Fe++;
}
function Be() {
	if (--Fe > 0) return;
	if (Le) {
		let e = Le;
		for (Le = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ie;) {
		let t = Ie;
		for (Ie = void 0; t;) {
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
function Ve(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function He(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ge(r), Ke(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ue(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (We(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function We(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Qe) || (e.globalVersion = Qe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ue(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = A, r = qe;
	A = e, qe = !0;
	try {
		Ve(e);
		let n = e.fn(e._value);
		(t.version === 0 || T(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		A = n, qe = r, He(e), e.flags &= -3;
	}
}
function Ge(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ge(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ke(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var qe = !0, Je = [];
function Ye() {
	Je.push(qe), qe = !1;
}
function Xe() {
	let e = Je.pop();
	qe = e === void 0 || e;
}
function Ze(e) {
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
var Qe = 0, $e = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, et = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!A || !qe || A === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== A) t = this.activeLink = new $e(A, this), A.deps ? (t.prevDep = A.depsTail, A.depsTail.nextDep = t, A.depsTail = t) : A.deps = A.depsTail = t, tt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = A.depsTail, t.nextDep = void 0, A.depsTail.nextDep = t, A.depsTail = t, A.deps === t && (A.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Qe++, this.notify(e);
	}
	notify(e) {
		ze();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Be();
		}
	}
};
function tt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) tt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var nt = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ Symbol(""), it = /* @__PURE__ */ Symbol(""), at = /* @__PURE__ */ Symbol("");
function j(e, t, n) {
	if (qe && A) {
		let t = nt.get(e);
		t || nt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new et()), r.map = t, r.key = n), r.track();
	}
}
function ot(e, t, n, r, i, a) {
	let o = nt.get(e);
	if (!o) {
		Qe++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (ze(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && te(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === at || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(at)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(rt)), f(e) && s(o.get(it)));
				break;
			case "delete":
				i || (s(o.get(rt)), f(e) && s(o.get(it)));
				break;
			case "set": f(e) && s(o.get(rt));
		}
	}
	Be();
}
function st(e) {
	let t = /* @__PURE__ */ M(e);
	return t === e || (j(t, "iterate", at), /* @__PURE__ */ qt(e)) ? t : /* @__PURE__ */ Kt(e) ? /* @__PURE__ */ Gt(e) ? t.map((e) => Zt(Xt(e))) : t.map(Zt) : t.map(Xt);
}
function ct(e) {
	return j(e = /* @__PURE__ */ M(e), "iterate", at), e;
}
function lt(e, t) {
	return /* @__PURE__ */ Kt(e) ? Zt(/* @__PURE__ */ Gt(e) ? Xt(t) : t) : Xt(t);
}
var ut = {
	__proto__: null,
	[Symbol.iterator]() {
		return dt(this, Symbol.iterator, (e) => lt(this, e));
	},
	concat(...e) {
		return st(this).concat(...e.map((e) => d(e) ? st(e) : e));
	},
	entries() {
		return dt(this, "entries", (e) => (e[1] = lt(this, e[1]), e));
	},
	every(e, t) {
		return mt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return mt(this, "filter", e, t, (e) => e.map((e) => lt(this, e)), arguments);
	},
	find(e, t) {
		return mt(this, "find", e, t, (e) => lt(this, e), arguments);
	},
	findIndex(e, t) {
		return mt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return mt(this, "findLast", e, t, (e) => lt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return mt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return mt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return gt(this, "includes", e);
	},
	indexOf(...e) {
		return gt(this, "indexOf", e);
	},
	join(e) {
		return st(this).join(e);
	},
	lastIndexOf(...e) {
		return gt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return mt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return _t(this, "pop");
	},
	push(...e) {
		return _t(this, "push", e);
	},
	reduce(e, ...t) {
		return ht(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ht(this, "reduceRight", e, t);
	},
	shift() {
		return _t(this, "shift");
	},
	some(e, t) {
		return mt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return _t(this, "splice", e);
	},
	toReversed() {
		return st(this).toReversed();
	},
	toSorted(e) {
		return st(this).toSorted(e);
	},
	toSpliced(...e) {
		return st(this).toSpliced(...e);
	},
	unshift(...e) {
		return _t(this, "unshift", e);
	},
	values() {
		return dt(this, "values", (e) => lt(this, e));
	}
};
function dt(e, t, n) {
	let r = ct(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ qt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ft(a.next(), n), i !== pt[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => ft(a._next(), n);
	}
	return a;
}
function ft(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var pt = Array.prototype;
function mt(e, t, n, r, i, a) {
	let o = ct(e), s = o !== e && !/* @__PURE__ */ qt(e), c = o[t];
	if (c !== pt[t]) {
		let t = c.apply(e, a);
		return s ? Xt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, lt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ht(e, t, n, r) {
	let i = ct(e), a = i !== e && !/* @__PURE__ */ qt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = lt(e, t)), n.call(this, t, lt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? lt(e, c) : c;
}
function gt(e, t, n) {
	let r = /* @__PURE__ */ M(e);
	j(r, "iterate", at);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Jt(n[0]) ? (n[0] = /* @__PURE__ */ M(n[0]), r[t](...n)) : i;
}
function _t(e, t, n = []) {
	Ye(), ze();
	let r = (/* @__PURE__ */ M(e))[t].apply(e, n);
	return Be(), Xe(), r;
}
var vt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), yt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function bt(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ M(this);
	return j(t, "has", e), t.hasOwnProperty(e);
}
var xt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? zt : Rt : i ? Lt : It).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ut[t])) return e;
			if (t === "hasOwnProperty") return bt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ N(e) ? e : n);
		if ((v(t) ? yt.has(t) : vt(t)) || (r || j(e, "get", t), i)) return o;
		if (/* @__PURE__ */ N(o)) {
			let e = a && te(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Ut(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Ut(o) : /* @__PURE__ */ Vt(o) : o;
	}
}, St = class extends xt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && te(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Kt(i);
			if (!/* @__PURE__ */ qt(n) && !/* @__PURE__ */ Kt(n) && (i = /* @__PURE__ */ M(i), n = /* @__PURE__ */ M(n)), !a && /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ N(e) ? e : r);
		return e === /* @__PURE__ */ M(r) && s && (o ? T(n, i) && ot(e, "set", t, n, i) : ot(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ot(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return v(t) && yt.has(t) || j(e, "has", t), n;
	}
	ownKeys(e) {
		return j(e, "iterate", d(e) ? "length" : rt), Reflect.ownKeys(e);
	}
}, Ct = class extends xt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, wt = /* @__PURE__ */ new St(), Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new St(!0), Dt = (e) => e, Ot = (e) => Reflect.getPrototypeOf(e);
function kt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ M(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Dt : t ? Zt : Xt;
		return !t && j(a, "iterate", l ? it : rt), s(Object.create(u), { next() {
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
function At(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function jt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ M(r), a = /* @__PURE__ */ M(n);
			e || (T(n, a) && j(i, "get", n), j(i, "get", a));
			let { has: o } = Ot(i), s = t ? Dt : e ? Zt : Xt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && j(/* @__PURE__ */ M(t), "iterate", rt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ M(n), i = /* @__PURE__ */ M(t);
			return e || (T(t, i) && j(r, "has", t), j(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ M(a), s = t ? Dt : e ? Zt : Xt;
			return !e && j(o, "iterate", rt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: At("add"),
		set: At("set"),
		delete: At("delete"),
		clear: At("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ M(this), r = Ot(n), i = /* @__PURE__ */ M(e), a = !t && !/* @__PURE__ */ qt(e) && !/* @__PURE__ */ Kt(e) ? i : e;
			return r.has.call(n, a) || T(e, a) && r.has.call(n, e) || T(i, a) && r.has.call(n, i) || (n.add(a), ot(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ qt(n) || /* @__PURE__ */ Kt(n) || (n = /* @__PURE__ */ M(n));
			let r = /* @__PURE__ */ M(this), { has: i, get: a } = Ot(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ M(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? T(n, s) && ot(r, "set", e, n, s) : ot(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ M(this), { has: n, get: r } = Ot(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ M(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ot(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ M(this), t = e.size !== 0, n = e.clear();
			return t && ot(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = kt(r, e, t);
	}), n;
}
function Mt(e, t) {
	let n = jt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Nt = { get: /* @__PURE__ */ Mt(!1, !1) }, Pt = { get: /* @__PURE__ */ Mt(!1, !0) }, Ft = { get: /* @__PURE__ */ Mt(!0, !1) }, It = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap();
function Bt(e) {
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
function Vt(e) {
	return /* @__PURE__ */ Kt(e) ? e : Wt(e, !1, wt, Nt, It);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return Wt(e, !1, Et, Pt, Lt);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return Wt(e, !0, Tt, Ft, Rt);
}
function Wt(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Bt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return /* @__PURE__ */ Kt(e) ? /* @__PURE__ */ Gt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function M(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ M(t) : e;
}
function Yt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && de(e, "__v_skip", !0), e;
}
var Xt = (e) => y(e) ? /* @__PURE__ */ Vt(e) : e, Zt = (e) => y(e) ? /* @__PURE__ */ Ut(e) : e;
// @__NO_SIDE_EFFECTS__
function N(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	return $t(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return $t(e, !0);
}
function $t(e, t) {
	return /* @__PURE__ */ N(e) ? e : new en(e, t);
}
var en = class {
	constructor(e, t) {
		this.dep = new et(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ M(e), this._value = t ? e : Xt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ qt(e) || /* @__PURE__ */ Kt(e);
		e = n ? e : /* @__PURE__ */ M(e), T(e, t) && (this._rawValue = e, this._value = n ? e : Xt(e), this.dep.trigger());
	}
};
function F(e) {
	return /* @__PURE__ */ N(e) ? e.value : e;
}
var tn = {
	get: (e, t, n) => t === "__v_raw" ? e : F(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ N(i) && !/* @__PURE__ */ N(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function nn(e) {
	return /* @__PURE__ */ Gt(e) ? e : new Proxy(e, tn);
}
var rn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new et(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Qe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && A !== this) return Re(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return We(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function an(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new rn(r, i, n);
}
var on = {}, sn = /* @__PURE__ */ new WeakMap(), cn = void 0;
function ln(e, t = !1, n = cn) {
	if (n) {
		let t = sn.get(n);
		t || sn.set(n, t = []), t.push(e);
	}
}
function un(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ qt(e) || o === !1 || o === 0 ? dn(e, 1) : dn(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ N(e) ? (h = () => e.value, y = /* @__PURE__ */ qt(e)) : /* @__PURE__ */ Gt(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Gt(e) || /* @__PURE__ */ qt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ N(e)) return e.value;
		if (/* @__PURE__ */ Gt(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ye();
			try {
				_();
			} finally {
				Xe();
			}
		}
		let t = cn;
		cn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			cn = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => dn(e(), t);
	}
	let x = Me(), S = () => {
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
	let C = b ? Array(e.length).fill(on) : on, ee = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => T(e, C[t])) : T(t, C))) {
					let e = cn;
					Ye();
					try {
						_ && _(), cn = m;
						let e = [
							t,
							C === on ? void 0 : b && C[0] === on ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						cn = e, Xe();
					}
				}
			} else m.run();
		}
	};
	return u && u(ee), m = new Pe(h), m.scheduler = l ? () => l(ee, !1) : ee, v = (e) => ln(e, !1, m), _ = m.onStop = () => {
		let e = sn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			sn.delete(m);
		}
	}, n ? a ? ee(!0) : C = m.run() : l ? l(ee.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function dn(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ N(e)) dn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) dn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		dn(e, t, n);
	});
	else if (ee(e)) {
		for (let r in e) dn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && dn(e[r], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function fn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		mn(e, t, n);
	}
}
function pn(e, t, n, r) {
	if (g(e)) {
		let i = fn(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			mn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(pn(e[a], t, n, r));
		return i;
	}
}
function mn(e, n, r, i = !0, a = !1) {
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
			Ye(), fn(s, null, 10, [
				e,
				i,
				o
			]), Xe();
			return;
		}
	}
	hn(e, r, o, i, c);
}
function hn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var I = [], gn = -1, _n = [], vn = null, yn = 0, bn = /* @__PURE__ */ Promise.resolve(), xn = null;
function Sn(e) {
	let t = xn || bn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Cn(e) {
	let t = gn + 1, n = I.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = I[r], a = jn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function wn(e) {
	if (!(e.flags & 1)) {
		let t = jn(e), n = I[I.length - 1];
		!n || !(e.flags & 2) && t >= jn(n) ? I.push(e) : I.splice(Cn(t), 0, e), e.flags |= 1, Tn();
	}
}
function Tn() {
	xn ||= bn.then(Mn);
}
function En(e) {
	if (!d(e)) vn && e.id === -1 ? vn.splice(yn + 1, 0, e) : e.flags & 1 || (_n.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) _n.push(e[t]);
	Tn();
}
function Dn(e, t, n, r = gn + 1) {
	for (; r < I.length; r++) {
		let n = I[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			I.splice(r, 1), r = e ? r - 1 : gn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function On(e, t, n = 0) {
	if (_n.length) {
		let e = _n, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < _n.length; i++) {
				let a = _n[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? _n[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => jn(e) - jn(t));
		if (_n.length = r, vn) {
			for (let e = 0; e < i.length; e++) vn.push(i[e]);
			return;
		}
		for (vn = i, yn = 0; yn < vn.length; yn++) {
			let e = vn[yn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		vn = null, yn = 0;
	}
}
var kn = !1;
function An(e, t) {
	if (kn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(_n);
	e(), kn = !0;
	try {
		Dn(void 0, t), On(void 0, n, t);
	} finally {
		kn = !1;
	}
}
var jn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Mn(e) {
	try {
		for (gn = 0; gn < I.length; gn++) {
			let e = I[gn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), fn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; gn < I.length; gn++) {
			let e = I[gn];
			e && (e.flags &= -2);
		}
		gn = -1, I.length = 0, On(e), xn = null, (I.length || _n.length) && Mn(e);
	}
}
var L = null, Nn = null;
function Pn(e) {
	let t = L;
	return L = e, Nn = e && e.type.__scopeId || null, t;
}
function Fn(e, t = L, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ji(-1);
		let i = Pn(t), a = Oi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Oi.length; e > a; e--) ki();
			Pn(i), r._d && ji(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function R(e, n) {
	if (L === null) return e;
	let r = ua(L), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && dn(o), i.push({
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
function In(e, t, n, r) {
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
		u && (Ye(), pn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Xe());
	}
}
function Ln(e, t) {
	if (X) {
		let n = X.provides, r = X.parent && X.parent.provides;
		r === n && (n = X.provides = Object.create(r)), n[e] = t;
	}
}
function Rn(e, t, n = !1) {
	let r = Xi();
	if (r || Ir) {
		let i = Ir ? Ir._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var zn = /* @__PURE__ */ Symbol.for("v-scx"), Bn = () => Rn(zn);
function Vn(e, t, n) {
	return Hn(e, t, n);
}
function Hn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (na) {
		if (c === "sync") {
			let e = Bn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = X;
	u.call = (e, t, n) => pn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, V(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : wn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = un(e, n, u);
	return na && (f ? f.push(h) : d && h()), h;
}
var Un = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ Symbol("_vte"), Gn = (e) => e.__isTeleport, Kn = (e) => e && (e.disabled || e.disabled === ""), qn = (e) => e && (e.defer || e.defer === ""), Jn = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Yn = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Xn = (e, t) => {
	let n = e && e.to;
	return _(n) ? t ? t(n) : null : n;
}, Zn = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Kn(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Kn(e.props), r = e.target = Xn(e.props, m), a = nr(r, e, h, p);
			r && (o !== "svg" && Jn(r) ? o = "svg" : o !== "mathml" && Yn(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), tr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Un.get(e) === t) {
					if (Un.delete(e), Kn(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), tr(e, !0);
					}
					x(e);
				}
			};
			Un.set(e, t), V(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), qn(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), tr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Un.get(e);
			if (u) {
				u.flags |= 8, Un.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Kn(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Jn(p) ? o = "svg" : (o === "mathml" || Yn(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), _i(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Qn(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = Xn(t.props, m);
				e && (t.target = e, Qn(t, e, null, l, 0));
			} else g && Qn(t, p, h, l, 1);
			tr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = Kn(f), m = a || !p, h = Un.get(e);
		if (h && (h.flags |= 8, Un.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: Qn,
	hydrate: $n
};
function Qn(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && (e.targetStart && r(e.targetStart, t, n), r(e.targetAnchor, t, n), n = e.targetAnchor);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Un.has(e) && (!d || Kn(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function $n(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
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
	let m = t.target = Xn(t.props, c), h = Kn(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (f(m, c), p(e, t), t.targetAnchor || nr(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || nr(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), tr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var er = Zn;
function tr(e, t) {
	let n = e.ctx;
	n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function nr(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Wn] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var rr = /* @__PURE__ */ Symbol("_leaveCb");
function ir(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Ei) {
			t = n;
			break;
		}
	}
	return t;
}
function ar(e) {
	if (!mr(e)) return Gn(e.type) && e.children ? ir(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function or(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		or(Gn(n.type) && ar(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && or(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === H && d(e.children)) {
		let n = Hr(e.children, !1);
		n && or(n, t);
	}
}
function sr(e) {
	if (e.component) return sr(e.component.subTree);
	if (e.type === H) {
		let t = d(e.children) && Hr(e.children, !1);
		return t ? sr(t) : void 0;
	}
	if (e.type !== Ei) return e;
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
	return g(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function cr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function lr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ur = /* @__PURE__ */ new WeakMap();
function dr(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => dr(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (pr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && dr(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? ua(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ M(v), b = v === t ? i : (e) => !lr(h, e) && u(y, e), x = (e, t) => !(t && lr(h, t));
	if (m != null && m !== p) {
		if (fr(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ N(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) fn(p, f, 12, [l, h]);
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
					i(), ur.delete(e);
				};
				t.id = -1, ur.set(e, t), V(t, r);
			} else fr(e), i();
		}
	}
}
function fr(e) {
	let t = ur.get(e);
	t && (t.flags |= 8, ur.delete(e));
}
me().requestIdleCallback, me().cancelIdleCallback;
var pr = (e) => !!e.type.__asyncLoader, mr = (e) => e.type.__isKeepAlive, hr = {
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
		let n = Xi(), r = n.ctx;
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
				t && Gi(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = i.get(e.key == null ? e.type : e.key);
			if (!t || t.component !== e.component) return !1;
			let n = e.component;
			return bi(n.m), bi(n.a), l(e, f, null, 1, s), V(() => {
				n.da && ue(n.da);
				let t = e.props && e.props.onVnodeUnmounted;
				t && Gi(t, n.parent, e), n.isDeactivated = !0;
			}, s), !0;
		};
		function p(e) {
			_r(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = da(pr(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !Fi(t, o)) ? p(t) : o && (_r(o), t && _r(t)), i.delete(e), a.delete(e);
		}
		Vn(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => gr(e, t)), t && m((e) => !gr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			if (g != null) {
				if (Si(n.subTree.type)) {
					let e = () => {
						let e = vr(n.subTree);
						e.component && i.set(g, e);
					};
					n.subTree.suspense.pendingBranch ? V(e, n.subTree.suspense) : e();
				} else i.set(g, vr(n.subTree));
			}
		};
		return xr(_), Sr(_), Cr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = vr(t);
				if (e.type === i.type && e.key === i.key) {
					_r(i);
					let e = i.component.da;
					e && V(e, r);
				} else p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!Pi(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = vr(r);
			if (s.type === Ei) return o = null, s;
			let c = s.type, l = da(pr(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !gr(u, l)) || d && l && gr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Bi(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && or(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Si(r.type) ? r : s;
		};
	}
};
function gr(e, t) {
	return d(e) ? e.some((e) => gr(e, t)) : _(e) ? e.split(",").includes(t) : h(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function _r(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function vr(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function yr(e, t, n = X, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ye();
			let i = $i(n), a = pn(t, n, e, r);
			return i(), Xe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var br = (e) => (t, n = X) => {
	na && e !== "sp" || yr(e, (...e) => t(...e), n);
}, xr = br("m"), Sr = br("u"), Cr = br("bum"), wr = "components", Tr = /* @__PURE__ */ Symbol.for("v-ndc");
function Er(e) {
	return _(e) ? Dr(wr, e, !1) || e : e || Tr;
}
function Dr(e, t, n = !0, r = !1) {
	let i = L || X;
	if (i) {
		let n = i.type;
		if (e === wr) {
			let e = da(n, !1);
			if (e && (e === t || e === w(t) || e === ce(w(t)))) return n;
		}
		let a = Or(i[e] || n[e], t) || Or(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function Or(e, t) {
	return e && (e[t] || e[w(t)] || e[ce(w(t))]);
}
function B(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ Gt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ qt(e), s = /* @__PURE__ */ Kt(e), e = ct(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Zt(Xt(e[n])) : Xt(e[n]) : e[n], n, void 0, a && a[n]);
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
var kr = (e) => e ? ta(e) ? ua(e) : kr(e.parent) : null, Ar = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => kr(e.parent),
	$root: (e) => kr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		wn(e.update);
	},
	$nextTick: (e) => e.n ||= Sn.bind(e.proxy),
	$watch: (e) => r
}), jr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Mr = {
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
			else if (jr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = Ar[n], f, p;
		if (d) return n === "$attrs" && j(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return jr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || jr(t, s) || u(a, s) || u(r, s) || u(Ar, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Nr() {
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
var Pr = 0;
function Fr(e, t) {
	return function(n, r = null) {
		g(n) || (n = s({}, n)), r != null && !y(r) && (r = null);
		let i = Nr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Pr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ma,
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
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, ua(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (pn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Ir;
				Ir = l;
				try {
					return e();
				} finally {
					Ir = t;
				}
			}
		};
		return l;
	};
}
var Ir = null, Lr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${se(t)}Modifiers`];
function Rr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Lr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(fe)));
	let c, l = i[c = le(n)] || i[c = le(w(n))];
	!l && o && (l = i[c = le(se(n))]), l && pn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, pn(u, e, 6, a);
	}
}
function zr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), y(e) && r.set(e, o), o) : (y(e) && r.set(e, null), null);
}
function Br(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, se(t)) || u(e, t));
}
function Vr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Pn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Vi(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Vi(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Ur(c);
		}
	} catch (t) {
		Oi.length = 0, mn(t, e, 1), v = q(Ei);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Wr(y, a)), b = Bi(b, y, !1, !0));
	}
	return n.dirs && (b = Bi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && or(Gn(b.type) && ar(b) || b, n.transition), v = b, Pn(_), v;
}
function Hr(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Pi(r)) {
			if (r.type !== Ei || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Ur = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Wr = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Gr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Kr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (qr(o, r, n) && !Br(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Kr(r, o, l) : !!o;
	return !1;
}
function Kr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || qr(t, e, a) && !Br(n, a)) return !0;
	}
	return !1;
}
function qr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !Te(r, i) : r !== i;
}
function Jr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Yr = {}, Xr = () => Object.create(Yr), Zr = (e) => Object.getPrototypeOf(e) === Yr;
function Qr(e, t, n, r = !1) {
	let i = {}, a = Xr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ei(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ht(i) : e.type.props ? i : a, e.attrs = a;
}
function $r(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ M(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Br(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = ti(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ei(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = se(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ti(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ot(e.attrs, "set", "");
}
function ei(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (ne(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Br(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ M(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = ti(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function ti(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = $i(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === se(n)) && (r = !0));
	}
	return r;
}
function ni(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return y(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		ri(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (ri(t)) {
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
function ri(e) {
	return e[0] !== "$" && !ne(e);
}
var ii = (e) => e === "_" || e === "_ctx" || e === "$stable", ai = (e) => d(e) ? e.map(Vi) : [Vi(e)], oi = (e, t, n) => {
	if (t._n) return t;
	let r = Fn((...e) => ai(t(...e)), n);
	return r._c = !1, r;
}, si = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ii(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = oi(n, i, r);
		else if (i != null) {
			let e = ai(i);
			t[n] = () => e;
		}
	}
}, ci = (e, t) => {
	let n = ai(t);
	e.slots.default = () => n;
}, li = (e, t, n) => {
	for (let r in t) (n || !ii(r)) && (e[r] = t[r]);
}, ui = (e, t, n) => {
	let r = e.slots = Xr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (li(r, t, n), n && de(r, "_", e, !0)) : si(t, r);
	} else t && ci(e, t);
}, di = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : li(a, n, r) : (o = !n.$stable, si(n, a)), s = n;
	} else n && (ci(e, n), s = { default: 1 });
	if (o) for (let e in a) !ii(e) && s[e] == null && delete a[e];
}, V = wi;
function fi(e) {
	return pi(e);
}
function pi(e, i) {
	let a = me();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Fi(e, t) && (i = xe(e), E(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Ti:
				y(e, t, r, i);
				break;
			case Ei:
				b(e, t, r, i);
				break;
			case Di:
				e ?? x(t, r, i, s);
				break;
			case H:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ee(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, Ce);
		}
		d != null && a ? dr(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && dr(e.ref, null, o, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, mi(e, a), s, u), _ && In(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Gi(f, r, e);
		}
		_ && In(e, null, r, "beforeMount");
		let v = gi(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Ci] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && V(() => {
			try {
				f && Gi(f, r, e), v && g.enter(d), _ && In(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Si(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Hi(e[l]) : Vi(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ae = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && hi(r, !1), (g = h.onVnodeBeforeUpdate) && Gi(g, r, n, e), f && In(n, e, r, "beforeUpdate"), r && hi(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? w(e.dynamicChildren, d, l, r, i, mi(n, a), o) : s || pe(e, n, l, null, r, i, mi(n, a), o, !1), u > 0) {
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
			g && Gi(g, r, n, e), f && In(n, e, r, "updated");
		}, i);
	}, w = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || xi(c), d = u && (c.type === H || !Fi(c, l) || c.shapeFlag & 198) ? m(u) : n;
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (w(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && _i(e, t, !0)) : pe(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : T(e, t, c);
	}, le = (e, t, n, r, i, a, o) => {
		let s = e.component = Yi(e, r, i);
		if (mr(e) && (s.ctx.renderer = Ce), ra(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, de, o, a), !e.el) {
				let r = s.subTree = q(Ei);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else de(s, e, t, n, i, a, o);
	}, T = (e, t, n) => {
		let r = t.component = e.component;
		if (Gr(e, t, n)) {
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
					let n = yi(e);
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
				hi(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && ue(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Gi(d, s, t, c), hi(e, !0);
				let f = Vr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || xi(p)), xe(p), e, i, a), t.el = f.el, u === null && Jr(e, f.el), r && V(r, i), (d = t.props && t.props.onVnodeUpdated) && V(() => Gi(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = pr(t);
				if (hi(e, !1), l && ue(l), !m && (o = c && c.onVnodeBeforeMount) && Gi(o, d, t), hi(e, !0), s && Te) {
					let t = () => {
						e.subTree = Vr(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Vr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && V(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					V(() => Gi(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && pr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && V(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Pe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => wn(u), hi(e, !0), l();
	}, fe = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, $r(e, t.props, r, n), di(e, t.children, n), Ye(), Dn(e), Xe();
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
			let n = t[p] = l ? Hi(t[p]) : Vi(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? be(e, a, o, !0, !1, f) : ie(t, r, i, a, o, s, c, l, f);
	}, ge = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Hi(t[u]) : Vi(t[u]);
			if (Fi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Hi(t[p]) : Vi(t[p]);
			if (Fi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Hi(t[u]) : Vi(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) E(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Hi(t[u]) : Vi(t[u]);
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
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Fi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? E(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let ee = x ? vi(C) : n;
			for (_ = ee.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || xi(f) : i;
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
		} else if (c === Di) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[rr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), V(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[rr];
					a._isLeaving && a[rr](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, E = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ye(), dr(s, null, n, e, !0), Xe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !pr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Gi(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && In(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && be(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && V(() => {
			_ && Gi(_, t, e), h && In(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === H;
		if (a && !i) {
			D(n, r);
			return;
		}
		if (t === Di) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? sr(e) : e, c = () => {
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
		bi(c), bi(l), r && ue(r), i.stop(), a ? (a.flags |= 8, E(o, e, t, n)) : o && (o.transition = e.vnode.transition, E(o, e, t, n)), s && V(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, V(u, t);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) E(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Wn];
		return n ? h(n) : t;
	}, Se = (e, t, n) => {
		An(() => {
			e == null ? t._vnode && E(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Ji());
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
		createApp: Fr(Se, we)
	};
}
function mi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function hi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function gi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function _i(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Hi(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && _i(t, a)), a.type === Ti && (a.patchFlag === -1 && (a = i[e] = Hi(a)), a.el = t.el), a.type === Ei && !a.el && (a.el = t.el);
	}
}
function vi(e) {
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
function yi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : yi(t);
}
function bi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function xi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return xi(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? xi(n.activeBranch) : null;
}
var Si = (e) => e.__isSuspense, Ci = /* @__PURE__ */ Symbol("_deferredEnter");
function wi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : En(e);
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), Ti = /* @__PURE__ */ Symbol.for("v-txt"), Ei = /* @__PURE__ */ Symbol.for("v-cmt"), Di = /* @__PURE__ */ Symbol.for("v-stc"), Oi = [], U = null;
function W(e = !1) {
	Oi.push(U = e ? null : []);
}
function ki() {
	Oi.pop(), U = Oi[Oi.length - 1] || null;
}
var Ai = 1;
function ji(e, t = !1) {
	Ai += e, e < 0 && U && t && (U.hasOnce = !0);
}
function Mi(e) {
	return e.dynamicChildren = Ai > 0 ? U || n : null, ki(), Ai > 0 && U && U.push(e), e;
}
function G(e, t, n, r, i, a) {
	return Mi(K(e, t, n, r, i, a, !0));
}
function Ni(e, t, n, r, i) {
	return Mi(q(e, t, n, r, i, !0));
}
function Pi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Fi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ii = ({ key: e }) => e ?? null, Li = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ N(e) || g(e) ? {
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
		key: t && Ii(t),
		ref: t && Li(t),
		scopeId: Nn,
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
	return s ? (Ui(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), Ai > 0 && !o && U && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && U.push(c), c;
}
var q = Ri;
function Ri(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== Tr || (e = Ei), Pi(e)) {
		let r = Bi(e, t, !0);
		return n && Ui(r, n), Ai > 0 && !a && U && (r.shapeFlag & 6 ? U[U.indexOf(e)] = r : U.push(r)), r.patchFlag = -2, r;
	}
	if (fa(e) && (e = e.__vccOpts), t) {
		t = zi(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = D(e)), y(n) && (/* @__PURE__ */ Jt(n) && !d(n) && (n = s({}, n)), t.style = he(n));
	}
	let o = _(e) ? 1 : Si(e) ? 128 : Gn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function zi(e) {
	return e ? /* @__PURE__ */ Jt(e) ? s({}, e) : Zr(e) ? s({}, e[sa] || e) : e : null;
}
function Bi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Wi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ii(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Li(t)) : [a, Li(t)] : Li(t) : a,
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
		ssContent: e.ssContent && Bi(e.ssContent),
		ssFallback: e.ssFallback && Bi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && or(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(Ti, null, e, t);
}
function Y(e = "", t = !1) {
	return t ? (W(), Ni(Ei, null, e)) : q(Ei, null, e);
}
function Vi(e) {
	return e == null || typeof e == "boolean" ? q(Ei) : d(e) ? q(H, null, e.slice()) : Pi(e) ? Hi(e) : q(Ti, null, String(e));
}
function Hi(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Bi(e);
}
function Ui(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ui(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Zr(t) ? t._ctx = L : r === 3 && L && (L.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Ui(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: L
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Wi(...e) {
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
function Gi(e, t, n, r = null) {
	pn(e, t, 7, [n, r]);
}
var Ki = /* @__PURE__ */ Nr(), qi = 0;
function Ji() {
	return qi;
}
function Yi(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Ki, o = {
		uid: qi++,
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
		scope: new je(!0),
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
		propsOptions: ni(i, a),
		emitsOptions: zr(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Rr.bind(null, o), e.ce && e.ce(o), o;
}
var X = null, Xi = () => X || L, Zi, Qi;
{
	let e = me(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Zi = t("__VUE_INSTANCE_SETTERS__", (e) => X = e), Qi = t("__VUE_SSR_SETTERS__", (e) => na = e);
}
var $i = (e) => {
	let t = X;
	return Zi(e), e.scope.on(), () => {
		e.scope.off(), Zi(t);
	};
}, ea = () => {
	X && X.scope.off(), Zi(null);
};
function ta(e) {
	return e.vnode.shapeFlag & 4;
}
var na = !1;
function ra(e, t = !1, n = !1) {
	t && Qi(t);
	let { props: r, children: i } = e.vnode, a = ta(e);
	Qr(e, r, a, t), ui(e, i, n || t);
	let o = a ? ia(e, t) : void 0;
	return t && Qi(!1), o;
}
function ia(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Mr);
	let { setup: r } = n;
	if (r) {
		Ye();
		let n = e.setupContext = r.length > 1 ? la(e) : null, i = $i(e), a = fn(r, e, 0, [e.props, n]), o = b(a);
		if (Xe(), i(), (o || e.sp) && !pr(e) && cr(e), o) {
			if (a.then(ea, ea), t) return a.then((n) => {
				Qi(!0);
				try {
					aa(e, n, t);
				} finally {
					Qi(!1);
				}
			}).catch((t) => {
				mn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else aa(e, a, t);
	} else oa(e, t);
}
function aa(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = nn(t)), oa(e, n);
}
function oa(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var sa = /* @__PURE__ */ Symbol(), ca = { get(e, t) {
	return j(e, "get", ""), t === sa ? e : e[t];
} };
function la(e) {
	return {
		attrs: new Proxy(e.attrs, ca),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function ua(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(nn(Yt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ar) return Ar[n](e);
		},
		has(e, t) {
			return t in e || t in Ar;
		}
	}) : e.proxy;
}
function da(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function fa(e) {
	return g(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ an(e, t, na);
function pa(e, t, n) {
	try {
		ji(-1);
		let r = arguments.length;
		return r === 2 ? y(t) && !d(t) ? Pi(t) ? q(e, null, [t]) : q(e, t) : q(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Pi(n) && (n = [n]), q(e, t, n));
	} finally {
		ji(1);
	}
}
var ma = "3.5.46", ha = void 0, ga = typeof window < "u" && window.trustedTypes;
if (ga) try {
	ha = /* @__PURE__ */ ga.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var _a = ha ? (e) => ha.createHTML(e) : (e) => e, va = "http://www.w3.org/2000/svg", ya = "http://www.w3.org/1998/Math/MathML", ba = typeof document < "u" ? document : null, xa = ba && /* @__PURE__ */ ba.createElement("template"), Sa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ba.createElementNS(va, e) : t === "mathml" ? ba.createElementNS(ya, e) : n ? ba.createElement(e, { is: n }) : ba.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ba.createTextNode(e),
	createComment: (e) => ba.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ba.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			xa.innerHTML = _a(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = xa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ca = /* @__PURE__ */ Symbol("_vtc");
function wa(e, t, n) {
	let r = e[Ca];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ta = /* @__PURE__ */ Symbol("_vod"), Ea = /* @__PURE__ */ Symbol("_vsh"), Da = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Ta] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Oa(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Oa(e, !0), r.enter(e)) : r.leave(e, () => {
			Oa(e, !1);
		}) : Oa(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Oa(e, t);
	}
};
function Oa(e, t) {
	e.style.display = t ? e[Ta] : "none", e[Ea] = !t;
}
var ka = /* @__PURE__ */ Symbol(""), Aa = /(?:^|;)\s*display\s*:/;
function ja(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Na(r, t, "");
			}
			else for (let e in t) n[e] ?? Na(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Na(r, i, "") : La(e, i, !_(t) && t ? t[i] : void 0, o) || Na(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ka];
			e && (n += ";" + e), r.cssText = n, a = Aa.test(n);
		}
	} else t && e.removeAttribute("style");
	Ta in e && (i && t === n || (e[Ta] = a ? r.display : ""), e[Ea] && (r.display = "none"));
}
var Ma = /\s*!important$/;
function Na(e, t, n) {
	if (d(n)) n.forEach((n) => Na(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ma.test(n) ? e.setProperty(t, n.replace(Ma, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ia(e, t);
		Ma.test(n) ? e.setProperty(se(r), n.replace(Ma, ""), "important") : e[r] = n;
	}
}
var Pa = [
	"Webkit",
	"Moz",
	"ms"
], Fa = {};
function Ia(e, t) {
	let n = Fa[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Fa[t] = r;
	r = ce(r);
	for (let n = 0; n < Pa.length; n++) {
		let i = Pa[n] + r;
		if (i in e) return Fa[t] = i;
	}
	return t;
}
function La(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var Ra = "http://www.w3.org/1999/xlink";
function za(e, t, n, r, i, a = ye(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ra, t.slice(6, t.length)) : e.setAttributeNS(Ra, t, n) : n == null || a && !be(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Ba(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? _a(n) : n);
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
		r === "boolean" ? n = be(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Va(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ha(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ua = /* @__PURE__ */ Symbol("_vei");
function Wa(e, t, n, r, i = null) {
	let a = e[Ua] || (e[Ua] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = qa(t);
		r ? Va(e, n, a[t] = Za(r, i), s) : o && (Ha(e, n, o, s), a[t] = void 0);
	}
}
var Ga = /(Once|Passive|Capture)$/, Ka = /^on:?(?:Once|Passive|Capture)$/;
function qa(e) {
	let t, n;
	for (; (n = e.match(Ga)) && !Ka.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : se(e.slice(2)), t];
}
var Ja = 0, Ya = /* @__PURE__ */ Promise.resolve(), Xa = () => Ja ||= (Ya.then(() => Ja = 0), Date.now());
function Za(e, t) {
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
				e && pn(e, t, 5, a);
			}
		} else pn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Xa(), n;
}
var Qa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, $a = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? wa(e, r, c) : t === "style" ? ja(e, n, r) : a(t) ? o(t) || Wa(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : eo(e, t, r, c)) ? (Ba(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || za(e, t, r, c, s, t !== "value")) : e._isVueCE && (to(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Ba(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), za(e, t, r, c));
};
function eo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Qa(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Qa(t) && _(n) ? !1 : t in e;
}
function to(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var no = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => ue(t, e) : t;
};
function ro(e) {
	e.target.composing = !0;
}
function io(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var ao = /* @__PURE__ */ Symbol("_assign"), oo = /* @__PURE__ */ Symbol("_initialValue");
function so(e, t, n) {
	return t && (e = e.trim()), n && (e = fe(e)), e;
}
var co = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[oo] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[oo] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[ao] = no(i);
		let a = r || i.props && i.props.type === "number";
		Va(e, t ? "change" : "input", (t) => {
			t.target.composing || e[ao](so(e.value, n, a));
		}), (n || a) && Va(e, "change", () => {
			e.value = so(e.value, n, a);
		}), t || (Va(e, "compositionstart", ro), Va(e, "compositionend", io), Va(e, "change", io));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[oo];
		delete e[oo], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[ao](so(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[ao] = no(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? fe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, lo = {
	deep: !0,
	created(e, t, n) {
		e[ao] = no(n), Va(e, "change", () => {
			let t = e._modelValue, n = ho(e), r = e.checked, i = e[ao];
			if (d(t)) {
				let e = Ee(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(go(e, r));
		});
	},
	mounted: uo,
	beforeUpdate(e, t, n) {
		e[ao] = no(n), uo(e, t, n);
	}
};
function uo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = Ee(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Te(t, go(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var fo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Va(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? fe(ho(e)) : ho(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[ao](i);
			} finally {
				Sn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[ao] = no(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		mo(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[ao] = no(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && po(t, r[1], r[0]) || mo(e, t, n);
	}
};
function po(e, t, n) {
	if (!n || d(e)) return Te(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function mo(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = ho(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : Ee(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(fe(s));
			} else if (Te(ho(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function ho(e) {
	return "_value" in e ? e._value : e.value;
}
function go(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var _o = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], vo = {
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
	exact: (e, t) => _o.some((n) => e[`${n}Key`] && !t.includes(n))
}, yo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = vo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, bo = /* @__PURE__ */ s({ patchProp: $a }, Sa), xo;
function So() {
	return xo ||= fi(bo);
}
var Co = ((...e) => {
	let t = So().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = To(e);
		if (!r) return;
		let i = t._component;
		g(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, wo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function wo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function To(e) {
	return _(e) ? document.querySelector(e) : e;
}
// node_modules/vue-router/dist/useApi-SF8tY_yo.js
var Eo = (e) => e.startsWith("/");
function Do(e) {
	return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e;
}
function Oo(e) {
	return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && Do(e.default);
}
var Q = Object.assign;
function ko(e, t) {
	let n = {};
	for (let r in t) {
		let i = t[r];
		n[r] = jo(i) ? i.map(e) : e(i);
	}
	return n;
}
var Ao = () => {}, jo = Array.isArray;
function Mo(e, t) {
	let n = {};
	for (let r in e) n[r] = r in t ? t[r] : e[r];
	return n;
}
var No = Symbol("");
function Po(e, t) {
	return Q(/* @__PURE__ */ Error(), {
		type: e,
		[No]: !0
	}, t);
}
function Fo(e, t) {
	return e instanceof Error && No in e && (t == null || !!(e.type & t));
}
var Io = Symbol(""), Lo = Symbol(""), Ro = Symbol(""), zo = Symbol(""), Bo = Symbol(""), Vo = Symbol("");
function Ho(e) {
	return Rn(zo);
}
// node_modules/vue-router/dist/devtools-RytpElE1.js
var Uo = typeof document < "u", Wo = /#/g, Go = /&/g, Ko = /\//g, qo = /=/g, Jo = /\?/g, Yo = /\+/g, Xo = /%5B/g, Zo = /%5D/g, Qo = /%5E/g, $o = /%60/g, es = /%7B/g, ts = /%7C/g, ns = /%7D/g, rs = /%20/g;
function is(e) {
	return e == null ? "" : encodeURI("" + e).replace(ts, "|").replace(Xo, "[").replace(Zo, "]");
}
function as(e) {
	return is(e).replace(es, "{").replace(ns, "}").replace(Qo, "^");
}
function os(e) {
	return is(e).replace(Yo, "%2B").replace(rs, "+").replace(Wo, "%23").replace(Go, "%26").replace($o, "`").replace(es, "{").replace(ns, "}").replace(Qo, "^");
}
function ss(e) {
	return os(e).replace(qo, "%3D");
}
function cs(e) {
	return is(e).replace(Wo, "%23").replace(Jo, "%3F");
}
function ls(e) {
	return cs(e).replace(Ko, "%2F");
}
function us(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var ds = /\/$/, fs = (e) => e.replace(ds, "");
function ps(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ||= t.slice(0, s), o = t.slice(s, t.length)), r = bs(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: us(o)
	};
}
function ms(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function hs(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && gs(t.matched[r], n.matched[i]) && _s(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function gs(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function _s(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!vs(e[n], t[n])) return !1;
	return !0;
}
function vs(e, t) {
	return jo(e) ? ys(e, t) : jo(t) ? ys(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function ys(e, t) {
	return jo(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function bs(e, t) {
	if (Eo(e)) return e;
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
var xs = {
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
function Ss(e) {
	let t = {};
	for (let n in xs) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return /* @__PURE__ */ Ht(t);
}
function Cs(e) {
	if (!e) {
		if (Uo) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), fs(e);
}
var ws = /^[^#]+#/;
function Ts(e, t) {
	return e.replace(ws, "#") + t;
}
function Es(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function Ds(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = Es(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var Os = "vue-router:scroll";
function ks() {
	try {
		return Q({}, JSON.parse(sessionStorage[Os]));
	} catch {
		return {};
	}
}
var As = /*#__PURE__*/ ks();
function js() {
	try {
		sessionStorage[Os] = JSON.stringify(As);
	} catch {}
}
function Ms(e, t) {
	return (history.state ? history.state.position - t : -1) + e;
}
function Ns(e, t = 0) {
	history.scrollRestoration === "manual" && (As[Ms(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, js());
}
function Ps(e) {
	let t = Ms(e, 0), n = As[t];
	return delete As[t], js(), n;
}
function Fs(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function Is(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function Ls(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(Yo, " "), i = r.indexOf("="), a = us(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : us(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			jo(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Rs(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = ss(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (jo(r) ? r.map((e) => e && os(e)) : [r && os(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function zs(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = jo(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Bs() {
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
function Vs(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(Po(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : Fs(e) ? c(Po(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r && r.instances[i], t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Hs(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (Do(s)) {
				let c = (s.__vccOpts || s)[t];
				c && a.push(Vs(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Oo(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = (s.__vccOpts || s)[t];
					return c && Vs(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Us(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => gs(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => gs(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
function Ws(e) {
	let t = Rn(Ro), n = Rn(zo), r = Z(() => {
		let n = F(e.to);
		return t.resolve(n);
	}), i = Z(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(gs.bind(null, i));
		if (o > -1) return o;
		let s = Ys(e[t - 2]);
		return t > 1 && Ys(i) === s && a[a.length - 1].path !== s ? a.findIndex(gs.bind(null, e[t - 2])) : o;
	}), a = Z(() => i.value > -1 && Js(n.params, r.value.params)), o = Z(() => i.value > -1 && i.value === n.matched.length - 1 && _s(n.params, r.value.params));
	function s(n = {}) {
		if (qs(n)) {
			let n = t[F(e.replace) ? "replace" : "push"](F(e.to)).catch(Ao);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => n), n;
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
function Gs(e) {
	return e.length === 1 ? e[0] : e;
}
var Ks = /* @__PURE__ */ z({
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
	useLink: Ws,
	setup(e, { slots: t }) {
		let n = /* @__PURE__ */ Vt(Ws(e)), { options: r } = Rn(Ro), i = Z(() => ({
			[Xs(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[Xs(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && Gs(t.default(n));
			return e.custom ? r : pa("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
});
function qs(e) {
	if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && (e.button === void 0 || e.button === 0)) {
		if (e.currentTarget && e.currentTarget.getAttribute) {
			let t = e.currentTarget.getAttribute("target");
			if (/\b_blank\b/i.test(t)) return;
		}
		return e.preventDefault && e.preventDefault(), !0;
	}
}
function Js(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (jo(r)) {
			if (!jo(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function Ys(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var Xs = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/vue-router.js
function Zs(e = "") {
	let t = [], n = [["", {}]], r = 0;
	e = Cs(e);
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
		createHref: Ts.bind(null, e),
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
			let i = this.location, o = e < 0 ? "back" : "forward";
			r = Math.max(0, Math.min(r + e, n.length - 1)), t && a(this.location, i, {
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
var Qs = {
	type: 0,
	value: ""
}, $s = /[a-zA-Z0-9_]/;
function ec(e) {
	if (!e) return [[]];
	if (e === "/") return [[Qs]];
	if (!Eo(e)) throw Error(`Invalid path "${e}"`);
	function t(e) {
		throw Error(`ERR (${n})/"${l}": ${e}`);
	}
	let n = 0, r = n, i = [], a;
	function o() {
		a && i.push(a), a = [];
	}
	let s = 0, c, l = "", u = "";
	function d() {
		l &&= (n === 0 ? a.push({
			type: 0,
			value: l
		}) : n === 1 || n === 2 || n === 3 ? (a.length > 1 && (c === "*" || c === "+") && t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`), a.push({
			type: 1,
			value: l,
			regexp: u,
			repeatable: c === "*" || c === "+",
			optional: c === "*" || c === "?"
		})) : t("Invalid state to consume buffer"), "");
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
			c === "(" ? n = 2 : $s.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
var tc = "[^/]+?", nc = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, rc = /[.+*?^${}()[\]/\\|]/g;
function ic(e, t) {
	let n = Q({}, nc, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(rc, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || tc;
				if (d !== tc) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(rc, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
				if (jo(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = jo(c) ? c.join("/") : c;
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
function ac(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function oc(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = ac(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (sc(r)) return 1;
		if (sc(i)) return -1;
	}
	return i.length - r.length;
}
function sc(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var cc = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function lc(e, t, n) {
	let r = Q(ic(ec(e.path), n), {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !r.record.aliasOf == !t.record.aliasOf && t.children.push(r), r;
}
function uc(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = Mo(cc, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = fc(e);
		s.aliasOf = r && r.record;
		let l = Mo(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(fc(Q({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Eo(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = lc(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !mc(d) && o(e.name)), vc(d) && c(d), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			o(f);
		} : Ao;
	}
	function o(e) {
		if (Is(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(o), t.alias.forEach(o));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name), e.children.forEach(o), e.alias.forEach(o));
		}
	}
	function s() {
		return n;
	}
	function c(e) {
		let t = gc(e, n);
		n.splice(t, 0, e), e.record.name && !mc(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw Po(1, { location: e });
			s = i.record.name, a = Q(dc(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name)), e.params && dc(e.params, i.keys.map((e) => e.name))), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Po(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = Q({}, t.params, e.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: hc(c)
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
function dc(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function fc(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: pc(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function pc(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function mc(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function hc(e) {
	return e.reduce((e, t) => Q(e, t.meta), {});
}
function gc(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		oc(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = _c(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function _c(e) {
	let t = e;
	for (; t = t.parent;) if (vc(t) && oc(e, t) === 0) return t;
}
function vc({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
var yc = /*#__PURE__*/ z({
	name: "RouterView",
	inheritAttrs: !1,
	props: {
		name: {
			type: String,
			default: "default"
		},
		route: Object
	},
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let r = Rn(Bo), i = Z(() => e.route || r.value), a = Rn(Lo, 0), o = Z(() => {
			let e = F(a), { matched: t } = i.value, n;
			for (; (n = t[e]) && !n.components;) e++;
			return e;
		}), s = Z(() => i.value.matched[o.value]);
		Ln(Lo, Z(() => o.value + 1)), Ln(Io, s), Ln(Bo, i), Ln(zo, Ss(i));
		let c = /* @__PURE__ */ new Set();
		Ln(Vo, c);
		let l = /* @__PURE__ */ P(), u = xs, { app: d } = Xi().appContext;
		return Vn(() => [
			l.value,
			s.value,
			e.name
		], ([e, t, n], [r, i, a]) => {
			t && (t.instances[n] = e, i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards))), !e || !t || i && gs(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
		}, { flush: "post" }), () => {
			let r = i.value, a = e.name, o = s.value, f = o && o.components[a];
			if (!f) return bc(n.default, {
				Component: f,
				route: r
			});
			let p = o.props[a], m = p ? p === !0 ? r.params : typeof p == "function" ? p(r) : p : null, h = (e) => {
				e.component.isUnmounted && (o.instances[a] = null);
			}, g = (e) => Sn(() => {
				for (; !e.el && e.component;) e = e.component.subTree;
				if (u === r || i.value !== r || e.el?.getRootNode() !== d._container.getRootNode()) return;
				let t = u;
				u = r;
				for (let e of c) e(r, t);
			}), _ = pa(f, Q({}, m, t, {
				onVnodeUnmounted: h,
				onVnodeMounted: g,
				onVnodeUpdated: g,
				ref: l
			}));
			return bc(n.default, {
				Component: _,
				route: r
			}) || _;
		};
	}
});
function bc(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var xc = yc;
function Sc(e) {
	let t = e.matcher || uc(e.routes, e), n = e.parseQuery || Ls, r = e.stringifyQuery || Rs, i = e.history, a = Bs(), o = Bs(), s = Bs(), c = /* @__PURE__ */ Qt(xs), l = /* @__PURE__ */ Qt(0), u = xs;
	Uo && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = ko.bind(null, (e) => "" + e), f = ko.bind(null, ls), p = ko.bind(null, us);
	function m(e, n) {
		let r, i;
		Is(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
			a ||= e.startsWith("/") ? xs : c.value;
			let r = ps(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return Q(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = Q({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? xs : c.value));
		let o;
		if (e.path != null) o = Q({}, e, { path: ps(n, e.path, a.path).path });
		else {
			let t = Q({}, e.params);
			for (let e in t) t[e] ?? delete t[e];
			o = Q({}, e, { params: f(t) }), a.params = f(a.params);
		}
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = ms(r, Q({}, e, {
			hash: as(u),
			path: s.path
		})), h = i.createHref(m);
		return Q({
			fullPath: m,
			hash: u,
			query: r === Rs ? zs(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function b(e) {
		return typeof e == "string" ? ps(n, e, c.value.path) : Q({}, e);
	}
	function x(e, t) {
		if (u !== e) return Po(8, {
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
		return !o && hs(r, i, n) && (f = Po(16, {
			to: d,
			from: i
		}), pe(i, i)), (f ? Promise.resolve(f) : ie(d, i)).catch((e) => Fo(e) ? Fo(e, 2) ? e : fe(e) : ue(e, d, i)).then((e) => {
			if (e) {
				if (Fo(e, 2)) return te(Q({ replace: s }, b(e.to), {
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
		let n, [r, i, s] = Us(e, t);
		n = Hs(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Vs(r, e, t));
		});
		let c = ne.bind(null, e, t);
		return n.push(c), E(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Vs(r, e, t));
			return n.push(c), E(n);
		}).then(() => {
			n = Hs(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Vs(r, e, t));
			});
			return n.push(c), E(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (jo(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Vs(i, e, t));
				else n.push(Vs(r.beforeEnter, e, t));
			}
			return n.push(c), E(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Hs(s, "beforeRouteEnter", e, t, re), n.push(c), E(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Vs(r, e, t));
			return n.push(c), E(n);
		}).catch((e) => Fo(e, 8) ? e : Promise.reject(e));
	}
	function ae(e, t, n) {
		s.list().forEach((r) => re(() => r(e, t, n)));
	}
	function w(e, t, n, r, a) {
		let o = x(e, t);
		if (o) return o;
		let s = t === xs, l = Uo && (s || !n) && Ps(e.fullPath);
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
				}), r).catch(Ao);
				return;
			}
			u = r;
			let o = c.value;
			Uo && n.delta && Ns(o.fullPath, n.delta), ie(r, o).catch((e) => Fo(e, 12) ? e : Fo(e, 2) ? (te(Q(b(e.to), { force: !0 }), r).then((e) => {
				Fo(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(Ao), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ue(e, r, o))).then((e) => {
				e ||= w(r, o, !1), e && (n.delta && !Fo(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && Fo(e, 20) && i.go(-1, !1)), ae(r, o, e);
			}).catch(Ao);
		});
	}
	let ce = Bs(), le = Bs(), T;
	function ue(e, t, n) {
		fe(e);
		let r = le.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function de() {
		return T && c.value !== xs ? Promise.resolve() : new Promise((e, t) => {
			ce.add([e, t]);
		});
	}
	function fe(e) {
		return T || (T = !e, se(), ce.list().forEach(([t, n]) => e ? n(e) : t()), ce.reset()), e;
	}
	function pe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Uo || !i ? Promise.resolve() : Sn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && Ds(e)).catch((e) => t === c.value && ue(e, t, n));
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
			e.component("RouterLink", Ks), e.component("RouterView", xc), e.config.globalProperties.$router = _e, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => F(c)
			}), Uo && !he && c.value === xs && (he = !0, S(i.location).catch((e) => {})), e.provide(Ro, _e), e.provide(zo, Ss(c)), e.provide(Bo, c);
			let t = e.unmount;
			ge.add(e), e.unmount = function() {
				ge.delete(e), ge.size < 1 && (u = xs, oe && oe(), oe = null, c.value = xs, he = !1, T = !1), t();
			};
		}
	};
	function E(e) {
		return e.reduce((e, t) => e.then(() => re(t)), Promise.resolve());
	}
	return _e;
}
// src/components/UiIcon.vue?vue&type=script&setup=true&lang.ts
var Cc = {
	class: "icon",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, wc = ["d"], $ = /* @__PURE__ */ z({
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
			close: "m6 6 12 12M6 18 18 6"
		};
		return (n, r) => (W(), G("svg", Cc, [K("path", { d: t[e.name] || t.info }, null, 8, wc)]));
	}
}), Tc = {
	class: "app-navigation",
	"aria-label": "Hauptnavigation"
}, Ec = /* @__PURE__ */ z({
	__name: "AppNavigation",
	setup(e) {
		let t = Ho(), n = [{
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
		return (e, r) => (W(), G("nav", Tc, [(W(), G(H, null, B(n, (e) => q(F(Ks), {
			key: e.name,
			to: e.to,
			class: D({ active: F(t).name === e.name })
		}, {
			default: Fn(() => [q($, { name: e.icon }, null, 8, ["name"]), K("span", null, O(e.label), 1)]),
			_: 2
		}, 1032, ["to", "class"])), 64))]));
	}
});
// src/composables/useMediaQuery.ts
function Dc(e) {
	let t = /* @__PURE__ */ P(!1), n, r = () => {
		t.value = n?.matches ?? !1;
	};
	return xr(() => {
		n = window.matchMedia?.(e), r(), n?.addEventListener("change", r);
	}), Cr(() => n?.removeEventListener("change", r)), t;
}
// src/assets/images/icon.svg
var Oc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%2310151d'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", kc = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20width='256'%20height='256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eWarmwasser-Zirkulation:%20Wassertropfen%20mit%20Zirkulationspfeilen%3c/title%3e%3cg%20fill='none'%20stroke='%2355c7cb'%20stroke-width='18'%20stroke-linecap='round'%3e%3cpath%20d='M26%2096%20C43%2036%20100%2010%20152%2028%20C182%2037%20204%2059%20215%2082'/%3e%3cpath%20d='M230%20160%20C213%20220%20156%20246%20104%20228%20C74%20219%2052%20197%2041%20174'/%3e%3c/g%3e%3cg%20fill='%2355c7cb'%3e%3cpath%20d='M195%2076%20L231%20107%20L235%2062%20Z'/%3e%3cpath%20d='M61%20180%20L25%20149%20L21%20194%20Z'/%3e%3c/g%3e%3cpath%20fill='%23ffcb62'%20d='M128%2060%20C120%2080%2085%20119%2085%20144%20C85%20168%20104%20187%20128%20187%20C152%20187%20171%20168%20171%20144%20C171%20119%20136%2080%20128%2060%20Z'/%3e%3cpath%20fill='none'%20stroke='%23eef4fc'%20stroke-width='8'%20stroke-linecap='round'%20d='M103%20143%20C103%20155%20111%20166%20123%20168'/%3e%3c/svg%3e", Ac = ["data-theme"], jc = { class: "app-header" }, Mc = { class: "header-inner" }, Nc = ["src"], Pc = { class: "header-actions" }, Fc = ["disabled", "aria-label"], Ic = ["aria-label"], Lc = { class: "panel-viewport" }, Rc = { class: "page-footer" }, zc = /* @__PURE__ */ z({
	__name: "App",
	props: {
		state: {},
		saveSettings: {},
		importHistory: {},
		resetLearning: {}
	},
	emits: ["refresh"],
	setup(e) {
		let t = e, n = Dc("(max-width: 640px)"), r = /* @__PURE__ */ P(null), i = /* @__PURE__ */ P(null), a = Z(() => i.value ?? !!t.state.darkMode);
		return (t, o) => (W(), G("div", {
			class: "app-shell",
			"data-theme": a.value ? "dark" : "light"
		}, [
			K("header", jc, [K("div", Mc, [
				q(F(Ks), {
					class: "brand",
					to: "/",
					"aria-label": "Zirkulation – zur Übersicht"
				}, {
					default: Fn(() => [K("img", {
						class: "brand-logo",
						src: a.value ? F(kc) : F(Oc),
						alt: "",
						width: "38",
						height: "38"
					}, null, 8, Nc), o[3] ||= K("span", { class: "brand-wordmark" }, [K("strong", null, "Warmwasser"), K("span", null, "Zirkulation")], -1)]),
					_: 1
				}),
				(W(), Ni(er, {
					to: r.value || "body",
					disabled: !F(n) || !r.value
				}, [q(Ec)], 8, ["to", "disabled"])),
				K("div", Pc, [K("button", {
					class: "icon-button refresh-button",
					disabled: e.state.loading,
					"aria-label": e.state.loading ? "Wird geladen …" : "Aktualisieren",
					title: "Aktualisieren",
					onClick: o[0] ||= (e) => t.$emit("refresh")
				}, [q($, { name: "refresh" })], 8, Fc), K("button", {
					class: "icon-button theme-button",
					"aria-label": a.value ? "Helle Ansicht aktivieren" : "Dunkle Ansicht aktivieren",
					onClick: o[1] ||= (e) => i.value = !a.value
				}, [q($, { name: a.value ? "sun" : "moon" }, null, 8, ["name"])], 8, Ic)])
			])]),
			K("div", Lc, [q(F(xc), null, {
				default: Fn(({ Component: n }) => [(W(), Ni(hr, null, [(W(), Ni(Er(n), {
					state: e.state,
					"save-settings": e.saveSettings,
					"import-history": e.importHistory,
					"reset-learning": e.resetLearning,
					onRefresh: o[2] ||= (e) => t.$emit("refresh")
				}, null, 40, [
					"state",
					"save-settings",
					"import-history",
					"reset-learning"
				]))], 1024))]),
				_: 1
			}), K("footer", Rc, [K("span", null, [o[4] ||= K("i", { class: "status-dot" }, null, -1), e.state.error ? (W(), G(H, { key: 0 }, [J("Verbindung unterbrochen")], 64)) : e.state.updatedAt ? (W(), G(H, { key: 1 }, [J("Aktualisiert " + O(new Date(e.state.updatedAt).toLocaleTimeString("de-DE")) + " · alle 15 Sekunden", 1)], 64)) : (W(), G(H, { key: 2 }, [J("Verbindung mit Home Assistant")], 64))]), o[5] ||= K("span", null, "Warmwasser-Zirkulation", -1)])]),
			K("div", {
				ref_key: "bottomNavigation",
				ref: r,
				class: "bottom-navigation"
			}, null, 512)
		], 8, Ac));
	}
}), Bc = () => ({
	darkMode: !1,
	entries: [],
	loading: !0,
	error: null,
	updatedAt: null
});
function Vc() {
	let e = /* @__PURE__ */ Vt(Bc());
	return {
		state: e,
		reset() {
			Object.assign(e, Bc());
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
function Hc() {
	let e = Vc(), t = null, n = !1, r = null, i = !1, a = !1, o = 0, s = 0;
	function c(r) {
		let i = t === null;
		t = r, e.setTheme(!!r.themes?.darkMode), i && n && e.state.updatedAt === null && f();
	}
	function l() {
		n || (n = !0, e.reset(), e.setTheme(!!t?.themes?.darkMode), r = window.setInterval(() => {
			document.visibilityState !== "hidden" && f();
		}, 15e3), f());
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
	async function f() {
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
		refresh: f,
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
		})
	};
}
// src/composables/useSidebarSwipe.ts
function Uc(e, t) {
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
var Wc = {
	class: "heatmap heatmap-card surface",
	"aria-label": "Zapfmuster nach Wochentag"
}, Gc = { class: "heatmap-header" }, Kc = {
	key: 0,
	class: "planning-note"
}, qc = {
	key: 1,
	class: "empty-heatmap"
}, Jc = { class: "heatmap-controls" }, Yc = { class: "overlay-toggles" }, Xc = { class: "heatmap-scroll" }, Zc = { key: 0 }, Qc = {
	key: 1,
	class: "visually-hidden"
}, $c = { scope: "row" }, el = [
	"data-row",
	"data-slot",
	"tabindex",
	"onFocus",
	"onKeydown",
	"title",
	"aria-label",
	"onClick"
], tl = { class: "legend" }, nl = {
	class: "cell-detail",
	"aria-live": "polite"
}, rl = { class: "heatmap-help" }, il = { class: "subtle" }, al = {
	key: 2,
	class: "calendar-hint"
}, ol = /* @__PURE__ */ z({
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
			Sn(() => s?.querySelector(`button[data-row="${i}"][data-slot="${o}"]`)?.focus());
		}
		return (t, u) => (W(), G("section", Wc, [
			K("div", Gc, [u[3] ||= K("h3", null, "Dein Warmwasser-Rhythmus", -1), K("span", null, "Letzte " + O(e.data.retention_days) + " Tage", 1)]),
			u[18] ||= K("p", { class: "subtle" }, "Die Farbsättigung zeigt stufenlos den Anteil beobachteter Tage mit erkanntem Zapfvorgang je halber Stunde.", -1),
			e.data.planning ? (W(), G("p", Kc, [J(O(e.data.planning.mode === "monitoring" ? "Planungsvorschau im Monitoring · automatische Schaltbefehle sind ausgeschaltet." : "Planung der nächsten " + e.data.planning.horizon_days + " Tage · Ausführung bei gültigen Live-Werten und freigegebener Steuerung."), 1), e.data.planning.vacation_active ? (W(), G(H, { key: 0 }, [J(" Das Urlaubsprofil bestimmt die dargestellten Freigaben.")], 64)) : Y("", !0)])) : Y("", !0),
			e.data.observed_dates ? Y("", !0) : (W(), G("p", qc, "Noch keine ausreichenden Beobachtungen vorhanden. Vorhandene HA-Historie wird zum Lernstart eingelesen. Vorhandene Lücken werden nicht als „kein Verbrauch“ gewertet.")),
			K("div", Jc, [u[7] ||= K("span", { class: "view-label" }, "ENTNAHMEN PRO HALBER STUNDE", -1), K("div", Yc, [
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[0] ||= (e) => n.value = e,
					type: "checkbox"
				}, null, 512), [[lo, n.value]]), u[4] ||= J("Freigaben", -1)]),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[1] ||= (e) => r.value = e,
					type: "checkbox"
				}, null, 512), [[lo, r.value]]), u[5] ||= J("Vorwärmen", -1)]),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": u[2] ||= (e) => i.value = e,
					type: "checkbox"
				}, null, 512), [[lo, i.value]]), u[6] ||= J("Zirkulationen", -1)])
			])]),
			K("div", Xc, [K("table", null, [
				u[9] ||= K("caption", { class: "visually-hidden" }, "Zapfvorgänge nach Wochentag und halber Stunde", -1),
				K("thead", null, [K("tr", null, [u[8] ||= K("th", { scope: "col" }, "Tag", -1), (W(), G(H, null, B(48, (e) => K("th", {
					key: e,
					scope: "col"
				}, [(e - 1) % 6 == 0 ? (W(), G("span", Zc, O(l(e - 1)), 1)) : (W(), G("span", Qc, O(l(e - 1)), 1))])), 64))])]),
				K("tbody", null, [(W(!0), G(H, null, B(e.data.rows, (e, t) => (W(), G("tr", { key: e.key }, [K("th", $c, O(c[e.key]), 1), (W(!0), G(H, null, B(e.cells, (s, c) => (W(), G("td", { key: c }, [K("button", {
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
				], 46, el)]))), 128))]))), 128))])
			])]),
			K("div", tl, [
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
			K("p", nl, O(s.value), 1),
			K("details", rl, [u[17] ||= K("summary", null, "Wie wird die Heatmap berechnet?", -1), K("p", il, "Ein Tag zählt pro Zelle ab " + O(e.data.minimum_coverage_minutes) + " Minuten gültiger Messungen bei ausgeschalteter Pumpe. Ab " + O(e.data.minimum_observed_days) + " Tagen gilt die Messbasis als ausreichend. Sonntage und konfigurierte Feiertage werden gemeinsam gezählt; jeder Kalendertag zählt einmal.", 1)]),
			e.data.calendar_enabled ? Y("", !0) : (W(), G("p", al, "Feiertage sind noch nicht konfiguriert. Land und Bundesland/Region unter „Konfigurieren → Feiertagskalender“ auswählen."))
		]));
	}
}), sl = {
	class: "history-status",
	"aria-label": "Historie und Lernplanung"
}, cl = { role: "status" }, ll = {
	key: 0,
	class: "calendar-hint"
}, ul = ["disabled"], dl = {
	key: 1,
	role: "status"
}, fl = {
	key: 2,
	role: "alert",
	class: "error"
}, pl = /* @__PURE__ */ z({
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
		return (t, a) => (W(), G("section", sl, [
			a[0] ||= K("h3", null, "Historie und Lernplanung", -1),
			K("p", cl, [J(O(o.value), 1), e.entry.history_import && ["loading", "complete"].includes(e.entry.history_import.state) ? (W(), G(H, { key: 0 }, [J(" · " + O(e.entry.history_import.days) + "/28 Tage geprüft · " + O(e.entry.history_import.events) + " zusätzliche Lernereignisse", 1)], 64)) : Y("", !0)]),
			e.entry.history_import?.assumed_pump_off ? (W(), G("p", ll, "Bei fehlenden historischen Pumpenaufzeichnungen wurde „Pumpe aus“ angenommen. Die daraus gelernten Muster bitte anhand der Heatmap prüfen.")) : Y("", !0),
			K("p", null, [K("strong", null, O(s.value ? "Nächster Muster-Vorschlag: " + s.value : "Noch kein freigegebener Musterstart mit ausreichender Messbasis."), 1)]),
			a[1] ||= K("p", { class: "hint" }, "Zum Vorwärmen braucht ein Zeitabschnitt mindestens drei ausreichend beobachtete Tage und Entnahmen an mindestens 60 % dieser Tage. Es gelten Freigabezeiten, Laufzeit und Tageslimit sowie mindestens 20 Minuten Abstand zwischen Starts. Schaltbefehle sind nur bei „Steuerung aktiv“ freigegeben.", -1),
			K("button", {
				type: "button",
				disabled: n.value || e.entry.history_import?.state === "loading",
				onClick: c
			}, O(n.value || e.entry.history_import?.state === "loading" ? "Historienimport läuft …" : "HA-Historie erneut einlesen"), 9, ul),
			i.value ? (W(), G("p", dl, O(i.value), 1)) : Y("", !0),
			r.value ? (W(), G("p", fl, O(r.value), 1)) : Y("", !0)
		]));
	}
}), ml = { class: "dialog-head" }, hl = /* @__PURE__ */ z({
	__name: "HistoryDialog",
	props: {
		entry: {},
		importHistory: {}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, r = /* @__PURE__ */ P(), i = document.activeElement;
		return xr(() => r.value?.showModal()), Cr(() => {
			r.value?.close(), i?.focus();
		}), (t, i) => (W(), G("dialog", {
			ref_key: "dialog",
			ref: r,
			class: "history-dialog",
			"aria-label": "Historie und Lernplanung",
			onCancel: i[1] ||= yo((e) => n("close"), ["prevent"]),
			onClick: i[2] ||= (e) => {
				e.target === r.value && n("close");
			}
		}, [K("div", ml, [i[3] ||= K("span", { class: "eyebrow" }, "DEINE LERNBASIS", -1), K("button", {
			class: "icon-button",
			"aria-label": "Dialog schließen",
			onClick: i[0] ||= (e) => n("close")
		}, [q($, { name: "close" })])]), q(pl, {
			entry: e.entry,
			"import-history": e.importHistory
		}, null, 8, ["entry", "import-history"])], 544));
	}
}), gl = { class: "system-card" }, _l = { class: "system-label" }, vl = { class: "status-illustration" }, yl = { class: "status-copy" }, bl = { class: "status-label" }, xl = { class: "status-action" }, Sl = { class: "next-time" }, Cl = {
	key: 0,
	class: "info-note vacation-status"
}, wl = { class: "metrics" }, Tl = { class: "metric surface" }, El = { class: "metric-label" }, Dl = { key: 0 }, Ol = { class: "metric-foot" }, kl = { class: "metric surface" }, Al = { class: "metric-label" }, jl = { key: 0 }, Ml = { class: "metric-foot" }, Nl = { class: "metric surface start-quota" }, Pl = { class: "metric-label" }, Fl = { class: "metric-foot" }, Il = { class: "metric surface" }, Ll = { class: "metric-label" }, Rl = { class: "bottom-grid" }, zl = { class: "surface plan-card" }, Bl = { class: "card-head" }, Vl = { class: "subtle" }, Hl = {
	key: 0,
	class: "timeline"
}, Ul = {
	key: 1,
	class: "empty-plan"
}, Wl = { class: "surface learn-card" }, Gl = { class: "card-head" }, Kl = { class: "learn-row" }, ql = { class: "small-tag" }, Jl = { class: "calendar-summary" }, Yl = /* @__PURE__ */ z({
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
		return (t, r) => (W(), G("article", gl, [
			K("p", _l, O(e.entry.title), 1),
			K("section", { class: D(["surface status-banner", {
				warning: e.entry.status_level === "warning",
				"error-state": e.entry.status_level === "error",
				monitor: !e.entry.enabled
			}]) }, [
				K("div", vl, [q($, { name: e.entry.status_level === "normal" ? e.entry.enabled ? "pump" : "eye" : "warning" }, null, 8, ["name"])]),
				K("div", yl, [
					K("span", bl, [r[2] ||= K("i", { class: "status-dot" }, null, -1), J(O(i.value), 1)]),
					K("h3", null, "Zirkulationspumpe · " + O(s.value), 1),
					K("p", null, O(e.entry.enabled ? "Steuerfreigabe ist gesetzt." : "Monitoring: Die Messwertbeobachtung schaltet die Pumpe nicht.") + " Bedarfsautomatik: " + O(e.entry.demand_automation ? "freigegeben" : "ausgeschaltet") + ".", 1)
				]),
				K("div", xl, [K("small", null, O(l.value ? "Bestätigte Endzeit des laufenden Laufs" : e.entry.enabled ? "Nächster Muster-Vorschlag" : "Planungsvorschau · keine Ausführung"), 1), K("span", Sl, O(l.value ?? c.value), 1)])
			], 2),
			e.entry.settings.vacation_active ? (W(), G("p", Cl, [q($, { name: "sun" }), r[3] ||= J("Urlaubsprofil aktiv · ersetzt den Wochen- und Feiertagsplan.", -1)])) : Y("", !0),
			K("div", wl, [
				K("section", Tl, [
					K("div", El, [r[4] ||= J("Vorlauf", -1), q($, { name: "thermo" })]),
					K("strong", null, [J(O(o(e.entry.flow)), 1), e.entry.flow?.value != null && !e.entry.flow.stale ? (W(), G("small", Dl, O(e.entry.flow.unit), 1)) : Y("", !0)]),
					K("span", Ol, O(e.entry.flow?.stale ? "Messwert veraltet" : e.entry.flow?.name || "Nicht konfiguriert"), 1)
				]),
				K("section", kl, [
					K("div", Al, [r[5] ||= J("Warmwasserpuffer", -1), q($, { name: "drop" })]),
					K("strong", null, [J(O(o(e.entry.buffer)), 1), e.entry.buffer?.value != null && !e.entry.buffer.stale ? (W(), G("small", jl, O(e.entry.buffer.unit), 1)) : Y("", !0)]),
					K("span", Ml, O(e.entry.buffer?.stale ? "Messwert veraltet" : e.entry.buffer?.name || "Nicht konfiguriert"), 1)
				]),
				K("section", Nl, [
					K("div", Pl, [r[6] ||= J("Starts heute", -1), q($, { name: "pump" })]),
					K("strong", null, [J(O(e.entry.daily_starts), 1), K("small", null, "von " + O(e.entry.max_starts) + " genutzt", 1)]),
					K("span", Fl, O(e.entry.remaining_starts > 0 ? `Noch ${e.entry.remaining_starts} ${e.entry.remaining_starts === 1 ? "Start" : "Starts"} verfügbar` : "Tageslimit erreicht · ab Mitternacht wieder frei"), 1)
				]),
				K("section", Il, [
					K("div", Ll, [r[7] ||= J("Laufzeit pro Start", -1), q($, { name: "clock" })]),
					K("strong", null, [J(O(F(a).format(e.entry.runtime_seconds / 60)), 1), r[8] ||= K("small", null, "min", -1)]),
					r[9] ||= K("span", { class: "metric-foot" }, "Innerhalb deiner Freigaben", -1)
				])
			]),
			e.entry.heatmap ? (W(), Ni(ol, {
				key: 1,
				data: e.entry.heatmap
			}, null, 8, ["data"])) : Y("", !0),
			K("div", Rl, [K("section", zl, [
				K("div", Bl, [K("h3", null, O(e.entry.enabled ? "Als Nächstes geplant" : "Deine Planungsvorschau"), 1), q(F(Ks), {
					class: "text-button",
					to: "/settings"
				}, {
					default: Fn(() => [r[10] ||= J("Zeitplan bearbeiten ", -1), q($, { name: "arrow" })]),
					_: 1
				})]),
				K("p", Vl, O(e.entry.enabled ? "Ausführung bei gültigen Live-Werten und freigegebener Steuerung." : "Auch im Monitoring sichtbar · ohne automatische Starts."), 1),
				u.value.length ? (W(), G("div", Hl, [(W(!0), G(H, null, B(u.value, (e, t) => (W(), G("div", {
					key: e.at,
					class: D(["timeline-item", { next: t === 0 }])
				}, [
					r[11] ||= K("i", { class: "timeline-point" }, null, -1),
					K("strong", null, O(d(e.at)), 1),
					r[12] ||= K("span", null, "Vorwärmen", -1)
				], 2))), 128))])) : (W(), G("p", Ul, "Noch kein freigegebener Musterstart mit ausreichender Messbasis."))
			]), K("section", Wl, [
				K("div", Gl, [r[14] ||= K("h3", null, "Ein System, das dazulernt.", -1), K("button", {
					class: "text-button",
					onClick: r[0] ||= (e) => n.value = !0
				}, [r[13] ||= J("Lernbasis ansehen ", -1), q($, { name: "arrow" })])]),
				K("div", Kl, [K("strong", null, [J(O(e.entry.heatmap?.observed_dates ?? 0) + " ", 1), r[15] ||= K("small", null, "Tage beobachtet", -1)]), K("span", ql, O(e.entry.learning_ready ? "Lernbasis ausreichend" : "Messdaten werden gesammelt"), 1)]),
				K("p", null, O(e.entry.sample_size) + " erkannte Ereignisse · Erkennungsschwelle " + O(F(a).format(e.entry.threshold)) + " °C/min", 1),
				K("p", Jl, "Feiertagskalender: " + O(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)
			])]),
			n.value ? (W(), Ni(hl, {
				key: 2,
				entry: e.entry,
				"import-history": e.importHistory,
				onClose: r[1] ||= (e) => n.value = !1
			}, null, 8, ["entry", "import-history"])) : Y("", !0)
		]));
	}
}), Xl = {
	class: "page",
	id: "overview"
}, Zl = {
	key: 0,
	class: "error",
	role: "alert"
}, Ql = {
	key: 1,
	class: "surface empty",
	role: "status"
}, $l = {
	key: 0,
	class: "surface empty"
}, eu = /* @__PURE__ */ z({
	__name: "DashboardView",
	props: {
		state: {},
		importHistory: {}
	},
	emits: ["refresh"],
	setup(e) {
		return (t, n) => (W(), G("main", Xl, [
			n[1] ||= K("h1", { class: "visually-hidden" }, "Übersicht", -1),
			n[2] ||= K("section", { class: "intro" }, [K("div", null, [
				K("span", { class: "eyebrow" }, "WARMWASSER ZU HAUSE"),
				K("h2", null, "Dein Warmwasser im Blick."),
				K("p", { class: "subtext" }, "Dein Alltag als Taktgeber. Dein System lernt mit.")
			])], -1),
			e.state.error ? (W(), G("div", Zl, [J(O(e.state.error) + " ", 1), K("button", {
				class: "secondary-button",
				onClick: n[0] ||= (e) => t.$emit("refresh")
			}, "Erneut versuchen")])) : e.state.loading && !e.state.entries.length ? (W(), G("p", Ql, "Die Betriebsdaten werden aus Home Assistant geladen …")) : (W(), G(H, { key: 2 }, [e.state.entries.length ? Y("", !0) : (W(), G("p", $l, "Keine geladene Warmwasser-Zirkulation gefunden. Die Integration unter „Geräte & Dienste“ einrichten.")), (W(!0), G(H, null, B(e.state.entries, (t) => (W(), Ni(Yl, {
				key: t.entry_id,
				entry: t,
				"import-history": e.importHistory
			}, null, 8, ["entry", "import-history"]))), 128))], 64))
		]));
	}
}), tu = ["aria-busy"], nu = {
	key: 0,
	class: "calendar-hint"
}, ru = {
	key: 1,
	class: "subtle"
}, iu = {
	key: 2,
	role: "status"
}, au = ["disabled"], ou = {
	key: 4,
	class: "reset-confirmation",
	role: "group",
	"aria-label": "Zurücksetzen bestätigen"
}, su = { class: "button-group" }, cu = ["disabled"], lu = ["disabled"], uu = {
	key: 5,
	role: "status",
	class: "success-message"
}, du = {
	key: 6,
	role: "alert",
	class: "error-message"
}, fu = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ z({
	__name: "LearningDataSettings",
	props: {
		entry: {},
		resetLearning: {},
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ P(!1), r = /* @__PURE__ */ P(!1), i = /* @__PURE__ */ P(""), a = /* @__PURE__ */ P(""), o = /* @__PURE__ */ P(), s = /* @__PURE__ */ P();
		async function c() {
			n.value = !0, a.value = "", i.value = "", await Sn(), s.value?.focus();
		}
		async function l() {
			n.value = !1, i.value = "", await Sn(), o.value?.focus();
		}
		async function u() {
			if (n.value && !r.value && !t.disabled && t.resetLearning) {
				r.value = !0, i.value = "", a.value = "";
				try {
					await t.resetLearning(t.entry.entry_id), n.value = !1, a.value = "Lerndaten zurückgesetzt. Das Live-Lernen beginnt neu.", await Sn(), o.value?.focus();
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
			e.entry.settings.mode === "active" ? (W(), G("p", nu, "Die Steuerung bleibt aktiv. Bedarfsstarts bleiben möglich; Musterstarts benötigen erst wieder eine ausreichende Lernbasis.")) : (W(), G("p", ru, "Monitoring bleibt aktiv: Es werden keine automatischen Schaltbefehle freigegeben.")),
			e.disabled ? (W(), G("p", iu, "Zurücksetzen ist bei unterbrochener Verbindung pausiert.")) : Y("", !0),
			n.value ? (W(), G("div", ou, [K("p", null, [K("strong", null, "Lerndaten für „" + O(e.entry.title) + "“ unwiderruflich löschen?", 1), d[0] ||= J(" Ein laufender Historienimport wird abgebrochen.", -1)]), K("div", su, [K("button", {
				ref_key: "cancelButton",
				ref: s,
				type: "button",
				class: "secondary-button",
				disabled: r.value,
				onClick: l
			}, "Abbrechen", 8, cu), K("button", {
				type: "button",
				class: "primary-button",
				disabled: r.value || e.disabled || !e.resetLearning,
				onClick: u
			}, O(r.value ? "Wird zurückgesetzt …" : "Lerndaten endgültig löschen"), 9, lu)])])) : (W(), G("button", {
				key: 3,
				ref_key: "resetButton",
				ref: o,
				type: "button",
				class: "secondary-button",
				disabled: e.disabled || !e.resetLearning,
				onClick: c
			}, "Lerndaten zurücksetzen", 8, au)),
			a.value ? (W(), G("p", uu, O(a.value), 1)) : Y("", !0),
			i.value ? (W(), G("p", du, O(i.value), 1)) : Y("", !0)
		], 8, tu));
	}
}), [["__scopeId", "data-v-fab8c742"]]), pu = {
	class: "control-settings settings-layout",
	"aria-label": "Zirkulation konfigurieren"
}, mu = {
	class: "settings-nav",
	"aria-label": "Einstellungsbereiche"
}, hu = ["aria-current", "onClick"], gu = ["disabled"], _u = { class: "section-heading" }, vu = { class: "schedule-actions" }, yu = ["data-day"], bu = ["aria-expanded", "onClick"], xu = { class: "day-name" }, Su = { class: "day-chips" }, Cu = {
	key: 0,
	class: "time-chip blocked-day"
}, wu = {
	key: 0,
	class: "day-editor"
}, Tu = { class: "time-windows" }, Eu = ["onUpdate:modelValue", "aria-label"], Du = ["onUpdate:modelValue", "aria-label"], Ou = ["aria-label", "onClick"], ku = [
	"disabled",
	"aria-label",
	"onClick"
], Au = ["disabled"], ju = { class: "section-heading" }, Mu = { class: "mode-grid" }, Nu = ["aria-pressed", "onClick"], Pu = ["disabled"], Fu = { class: "section-heading" }, Iu = { class: "setting-row" }, Lu = ["aria-checked"], Ru = {
	class: "vacation-fields",
	"data-day": "vacation"
}, zu = { class: "time-windows" }, Bu = ["onUpdate:modelValue", "aria-label"], Vu = ["onUpdate:modelValue", "aria-label"], Hu = ["aria-label", "onClick"], Uu = ["disabled"], Wu = {
	key: 0,
	class: "subtle"
}, Gu = ["disabled"], Ku = { class: "section-heading" }, qu = { class: "field-grid" }, Ju = { class: "field" }, Yu = ["max"], Xu = { class: "field" }, Zu = ["max"], Qu = { class: "surface settings-card" }, $u = { class: "section-heading" }, ed = { class: "device-list" }, td = {
	class: "secondary-button native-config-link",
	href: "/config/integrations/integration/warmwasser_zirkulation",
	title: "Das Zahnrad am gewünschten Eintrag öffnet die native Konfiguration"
}, nd = { class: "settings-info" }, rd = { class: "surface settings-card" }, id = { class: "section-heading" }, ad = { class: "device-list" }, od = {
	key: 0,
	class: "error"
}, sd = {
	key: 1,
	class: "error",
	role: "alert"
}, cd = {
	key: 2,
	class: "error",
	role: "alert"
}, ld = {
	key: 3,
	class: "success-message",
	role: "status"
}, ud = { class: "save-bar" }, dd = { class: "button-group" }, fd = ["disabled"], pd = ["disabled"], md = /* @__PURE__ */ z({
	__name: "ControlSettings",
	props: {
		entry: {},
		saveSettings: {},
		resetLearning: {},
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
		Vn(() => t.entry.settings_revision, () => {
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
		return (t, n) => (W(), G("section", pu, [K("aside", mu, [(W(), G(H, null, B([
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
			}
		], (e) => K("button", {
			key: e.key,
			type: "button",
			class: D({ active: d.value === e.key }),
			"aria-current": d.value === e.key ? "page" : void 0,
			onClick: (t) => d.value = e.key
		}, [q($, { name: e.icon }, null, 8, ["name"]), J(O(e.label), 1)], 10, hu)), 64)), n[4] ||= K("p", { class: "nav-description" }, "Freigaben erlauben gezielte Starts. Die Pumpe läuft innerhalb dieser Zeiten nicht dauerhaft.", -1)]), K("form", {
			class: "settings-content",
			novalidate: "",
			onSubmit: yo(x, ["prevent"]),
			onInput: _,
			onChange: _
		}, [
			R(K("fieldset", {
				class: "settings-card surface",
				disabled: c.value || e.disabled
			}, [
				n[12] ||= K("legend", { class: "visually-hidden" }, "Wochenplan", -1),
				K("div", _u, [q($, { name: "calendar" }), n[5] ||= K("h3", null, "Deine Freigabezeiten", -1)]),
				n[13] ||= K("p", { class: "settings-description" }, "Lege fest, wann automatisch zirkuliert werden darf. Mehrere Zeiträume pro Tag sind möglich – etwa morgens und abends. Es gilt die Home-Assistant-Zeitzone.", -1),
				K("div", vu, [n[7] ||= K("span", null, "WOCHENPLAN", -1), K("button", {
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
					K("span", xu, O(t), 1),
					K("span", Su, [(W(!0), G(H, null, B(r.value.schedule[e], (e, t) => (W(), G("span", {
						key: t,
						class: "time-chip"
					}, O(e.start) + " – " + O(e.end), 1))), 128)), r.value.schedule[e].length ? Y("", !0) : (W(), G("span", Cu, "Keine Freigabe"))]),
					q($, { name: "chevron" })
				], 8, bu), f.value === e ? (W(), G("div", wu, [K("ul", Tu, [(W(!0), G(H, null, B(r.value.schedule[e], (i, a) => (W(), G("li", {
					key: a,
					class: "time-line"
				}, [
					K("label", null, [n[8] ||= J("Von ", -1), R(K("input", {
						"onUpdate:modelValue": (e) => i.start = e,
						type: "time",
						required: "",
						"aria-label": `${t} Abschnitt ${a + 1} von`
					}, null, 8, Eu), [[co, i.start]])]),
					n[10] ||= K("span", { class: "dash" }, "—", -1),
					K("label", null, [n[9] ||= J("Bis ", -1), R(K("input", {
						"onUpdate:modelValue": (e) => i.end = e,
						type: "text",
						inputmode: "numeric",
						pattern: "([01][0-9]|2[0-3]):[0-5][0-9]|24:00",
						placeholder: "HH:MM",
						required: "",
						"aria-label": `${t} Abschnitt ${a + 1} bis`
					}, null, 8, Du), [[co, i.end]])]),
					K("button", {
						class: "icon-button",
						type: "button",
						"aria-label": `${t} Abschnitt ${a + 1} entfernen`,
						onClick: (t) => y(r.value.schedule[e], a)
					}, [q($, { name: "trash" })], 8, Ou)
				]))), 128))]), K("button", {
					class: "add-window",
					type: "button",
					disabled: r.value.schedule[e].length >= 12,
					"aria-label": `${t} Zeitraum hinzufügen`,
					onClick: (t) => v(r.value.schedule[e])
				}, [q($, { name: "plus" }), n[11] ||= J("Zeitraum hinzufügen", -1)], 8, ku)])) : Y("", !0)], 10, yu)), 64)),
				n[14] ||= K("p", { class: "settings-info" }, "Sonn- und Feiertage verwenden dieselben Zeitfenster. Maximal zwölf Abschnitte pro Tag, Ende bis 24:00. Ein kompletter Lauf muss in einen Abschnitt passen.", -1)
			], 8, gu), [[Da, d.value === "schedule"]]),
			R(K("div", null, [
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[17] ||= K("legend", { class: "visually-hidden" }, "Betriebsart", -1),
					K("div", ju, [q($, { name: "sliders" }), n[15] ||= K("h3", null, "Betriebsart", -1)]),
					n[18] ||= K("p", { class: "settings-description" }, "Du entscheidest, ob dein System beobachtet oder die Zirkulation übernimmt.", -1),
					K("div", Mu, [(W(), G(H, null, B([{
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
					], 10, Nu)), 64))]),
					n[19] ||= K("p", { class: "settings-info" }, "Beim Wechsel ins Monitoring wird ein von dieser Integration gestarteter Lauf beendet.", -1)
				], 8, Au),
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[27] ||= K("legend", { class: "visually-hidden" }, "Urlaubsprofil", -1),
					K("div", Fu, [q($, { name: "sun" }), n[20] ||= K("h3", null, "Urlaubsprofil", -1)]),
					n[28] ||= K("p", { class: "settings-description" }, "Ein eigener Tagesrhythmus für die Zeit zu Hause – oder keine Freigabe, wenn du unterwegs bist.", -1),
					K("div", Iu, [n[21] ||= K("div", null, [K("strong", null, "Urlaubsprofil verwenden"), K("p", null, "Ersetzt den gesamten Wochen- und Feiertagsplan, bis du es wieder ausschaltest.")], -1), K("button", {
						class: "switch",
						type: "button",
						role: "switch",
						"aria-checked": r.value.vacation_active,
						"aria-label": "Urlaubsprofil aktivieren",
						onClick: n[0] ||= (e) => {
							r.value.vacation_active = !r.value.vacation_active, _();
						}
					}, null, 8, Lu)]),
					R(K("div", Ru, [
						n[26] ||= K("p", { class: "subtle" }, "Diese Freigaben gelten an jedem Urlaubstag.", -1),
						K("ul", zu, [(W(!0), G(H, null, B(r.value.vacation_windows, (e, t) => (W(), G("li", {
							key: t,
							class: "time-line"
						}, [
							K("label", null, [n[22] ||= J("Von ", -1), R(K("input", {
								"onUpdate:modelValue": (t) => e.start = t,
								type: "time",
								"aria-label": `Urlaub Abschnitt ${t + 1} von`
							}, null, 8, Bu), [[co, e.start]])]),
							n[24] ||= K("span", { class: "dash" }, "—", -1),
							K("label", null, [n[23] ||= J("Bis ", -1), R(K("input", {
								"onUpdate:modelValue": (t) => e.end = t,
								type: "text",
								inputmode: "numeric",
								placeholder: "HH:MM",
								"aria-label": `Urlaub Abschnitt ${t + 1} bis`
							}, null, 8, Vu), [[co, e.end]])]),
							K("button", {
								class: "icon-button",
								type: "button",
								"aria-label": `Urlaub Abschnitt ${t + 1} entfernen`,
								onClick: (e) => y(r.value.vacation_windows, t)
							}, [q($, { name: "trash" })], 8, Hu)
						]))), 128))]),
						K("button", {
							class: "add-window",
							type: "button",
							disabled: r.value.vacation_windows.length >= 12,
							"aria-label": "Urlaub Zeitraum hinzufügen",
							onClick: n[1] ||= (e) => v(r.value.vacation_windows)
						}, [q($, { name: "plus" }), n[25] ||= J("Zeitraum hinzufügen", -1)], 8, Uu),
						r.value.vacation_windows.length ? Y("", !0) : (W(), G("p", Wu, "Keine Zeiträume: automatische Starts sind im Urlaub gesperrt."))
					], 512), [[Da, r.value.vacation_active]])
				], 8, Pu),
				K("fieldset", {
					class: "surface settings-card",
					disabled: c.value || e.disabled
				}, [
					n[32] ||= K("legend", { class: "visually-hidden" }, "Grenzen für die Automatik", -1),
					K("div", Ku, [q($, { name: "clock" }), n[29] ||= K("h3", null, "Grenzen für die Automatik", -1)]),
					n[33] ||= K("p", { class: "settings-description" }, "Wähle deine Pumpenlaufzeit frei in Minuten. Dezimalwerte sind möglich; gespeichert wird sekundengenau.", -1),
					K("div", qu, [K("label", Ju, [
						n[30] ||= K("span", null, "Laufzeit pro Start · Minuten", -1),
						R(K("input", {
							"onUpdate:modelValue": n[2] ||= (e) => i.value = e,
							type: "number",
							min: 1 / 60,
							max: m.value,
							step: "any",
							inputmode: "decimal",
							"aria-label": "Pumpenlaufzeit in Minuten"
						}, null, 8, Yu), [[co, i.value]]),
						K("small", null, "1 Sekunde bis " + O(m.value.toLocaleString("de-DE")) + " Minuten", 1)
					]), K("label", Xu, [n[31] ||= K("span", null, "Maximale Starts pro Tag", -1), R(K("input", {
						"onUpdate:modelValue": n[3] ||= (e) => a.value = e,
						type: "number",
						min: "1",
						max: e.entry.max_daily_starts ?? 100,
						step: "1",
						"aria-label": "Maximale Starts pro Tag"
					}, null, 8, Zu), [[co, a.value]])])]),
					n[34] ||= K("p", { class: "settings-info" }, "Änderungen gelten für künftige Starts. Ein laufender Pumpenlauf behält seine bestätigte Endzeit.", -1)
				], 8, Gu)
			], 512), [[Da, d.value === "operation"]]),
			R(K("div", null, [K("section", Qu, [
				K("div", $u, [q($, { name: "link" }), n[35] ||= K("h3", null, "Deine Geräte", -1)]),
				n[40] ||= K("p", { class: "settings-description" }, "Sensoren und Pumpenschalter werden mit Home Assistants durchsuchbarer Geräteauswahl eingerichtet.", -1),
				K("dl", ed, [
					K("div", null, [n[36] ||= K("dt", null, "Vorlauftemperatur", -1), K("dd", null, O(e.entry.flow?.name || "Nicht konfiguriert"), 1)]),
					K("div", null, [n[37] ||= K("dt", null, "Warmwasserpuffer", -1), K("dd", null, O(e.entry.buffer?.name || "Nicht konfiguriert"), 1)]),
					K("div", null, [n[38] ||= K("dt", null, "Zirkulationspumpe", -1), K("dd", null, O(e.entry.pump.entity_id), 1)])
				]),
				K("a", td, [n[39] ||= J("Geräte in Home Assistant auswählen ", -1), q($, { name: "arrow" })]),
				K("p", nd, "Über das Zahnrad am Eintrag „" + O(e.entry.title) + "“ die Konfiguration öffnen.", 1)
			]), K("section", rd, [
				K("div", id, [q($, { name: "calendar" }), n[41] ||= K("h3", null, "Feiertage & Region", -1)]),
				n[43] ||= K("p", { class: "settings-description" }, "An gesetzlichen Feiertagen gilt derselbe Plan wie an Sonntagen.", -1),
				K("dl", ad, [K("div", null, [n[42] ||= K("dt", null, "Land / Region", -1), K("dd", null, O(e.entry.country ? [e.entry.country, e.entry.subdivision].filter(Boolean).join(" · ") : "Nicht konfiguriert"), 1)])]),
				n[44] ||= K("p", { class: "settings-info" }, "Land und Bundesland/Region sind in derselben HA-Konfiguration änderbar.", -1)
			])], 512), [[Da, d.value === "devices"]]),
			R(q(fu, {
				entry: e.entry,
				"reset-learning": e.resetLearning,
				disabled: e.disabled || c.value
			}, null, 8, [
				"entry",
				"reset-learning",
				"disabled"
			]), [[Da, d.value === "learning"]]),
			e.entry.reason === "pump_unreachable" ? (W(), G("p", od, "Pumpenfehler: Gerät und Erreichbarkeit prüfen. Erneutes Speichern quittiert den Fehler und gibt die gewählte Betriebsart wieder frei.")) : Y("", !0),
			p.value ? (W(), G("p", sd, "Die Konfiguration wurde inzwischen geändert. Deine Eingaben wurden erhalten. Vor weiteren Änderungen den gespeicherten Stand neu laden.")) : Y("", !0),
			u.value ? (W(), G("p", cd, O(u.value), 1)) : Y("", !0),
			l.value ? (W(), G("p", ld, O(l.value), 1)) : Y("", !0),
			K("div", ud, [K("span", { class: D(["save-caption", { dirty: s.value }]) }, [n[45] ||= K("i", { class: "status-dot" }, null, -1), J(O(s.value ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"), 1)], 2), K("div", dd, [K("button", {
				class: "secondary-button",
				type: "button",
				disabled: c.value,
				onClick: g
			}, "Gespeicherten Stand neu laden", 8, fd), K("button", {
				class: "primary-button",
				type: "submit",
				disabled: c.value || e.disabled || p.value || !s.value && e.entry.reason !== "pump_unreachable"
			}, [q($, { name: "check" }), J(O(c.value ? "Wird gespeichert …" : "Änderungen speichern"), 1)], 8, pd)])]),
			n[46] ||= K("p", { class: "settings-info" }, "Automatische Starts benötigen frische Messwerte, eine bestätigte Pumpe und ausreichend Freigabezeit.", -1)
		], 32)]));
	}
}), hd = {
	class: "page",
	id: "settings"
}, gd = { class: "intro" }, _d = {
	key: 0,
	class: "field"
}, vd = ["value"], yd = {
	key: 0,
	class: "error",
	role: "alert"
}, bd = {
	key: 1,
	class: "surface empty",
	role: "status"
}, xd = [
	{
		path: "/",
		name: "dashboard",
		component: eu
	},
	{
		path: "/settings",
		name: "settings",
		component: /* @__PURE__ */ z({
			__name: "SettingsView",
			props: {
				state: {},
				saveSettings: {},
				resetLearning: {}
			},
			emits: ["refresh"],
			setup(e) {
				let t = e, n = /* @__PURE__ */ P(t.state.entries[0]?.entry_id ?? "");
				return Vn(() => t.state.entries.map((e) => e.entry_id), (e) => {
					e.includes(n.value) || (n.value = e[0] ?? "");
				}), (t, r) => (W(), G("main", hd, [
					r[4] ||= K("h1", { class: "visually-hidden" }, "Einstellungen", -1),
					K("section", gd, [r[3] ||= K("div", null, [
						K("span", { class: "eyebrow" }, "DEIN SYSTEM. DEINE EINSTELLUNGEN."),
						K("h2", null, "So passt es zu deinem Alltag."),
						K("p", { class: "subtext" }, "Freigaben, Betriebsart und Geräte an einem Ort.")
					], -1), e.state.entries.length > 1 ? (W(), G("label", _d, [r[2] ||= J("System", -1), R(K("select", { "onUpdate:modelValue": r[0] ||= (e) => n.value = e }, [(W(!0), G(H, null, B(e.state.entries, (e) => (W(), G("option", {
						key: e.entry_id,
						value: e.entry_id
					}, O(e.title), 9, vd))), 128))], 512), [[fo, n.value]])])) : Y("", !0)]),
					e.state.error ? (W(), G("div", yd, [J(O(e.state.error) + " Deine Eingaben bleiben erhalten. ", 1), K("button", {
						class: "secondary-button",
						onClick: r[1] ||= (e) => t.$emit("refresh")
					}, "Erneut versuchen")])) : Y("", !0),
					e.state.entries.length ? Y("", !0) : (W(), G("p", bd, O(e.state.loading ? "Konfiguration wird geladen …" : "Kein geladenes System verfügbar."), 1)),
					(W(!0), G(H, null, B(e.state.entries, (t) => R((W(), Ni(md, {
						key: t.entry_id,
						entry: t,
						"save-settings": e.saveSettings,
						"reset-learning": e.resetLearning,
						disabled: !!e.state.error
					}, null, 8, [
						"entry",
						"save-settings",
						"reset-learning",
						"disabled"
					])), [[Da, t.entry_id === n.value]])), 128))
				]));
			}
		})
	},
	{
		path: "/:pathMatch(.*)*",
		redirect: { name: "dashboard" }
	}
];
function Sd() {
	return Sc({
		history: Zs(),
		routes: xd
	});
}
// src/main.ts
var Cd = "/warmwasser-zirkulation-static/panel.css";
function wd(e) {
	try {
		let t = new URL(e, "http://localhost").searchParams.get("v");
		return t && /^[0-9a-f]{1,64}$/i.test(t) ? `${Cd}?v=${t}` : Cd;
	} catch {
		return Cd;
	}
}
var Td = class extends HTMLElement {
	app = null;
	#e = Hc();
	#t = null;
	set hass(e) {
		this.#e.setHass(e);
	}
	connectedCallback() {
		if (this.app) return;
		let e = this.shadowRoot ?? this.attachShadow({ mode: "open" });
		e.replaceChildren();
		let t = document.createElement("link");
		t.rel = "stylesheet", t.href = wd(import.meta.url);
		let n = document.createElement("div");
		n.className = "panel-root", e.append(t, n), this.#t = Uc(n, () => {
			this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				detail: { open: !0 },
				bubbles: !0,
				composed: !0
			}));
		});
		let r = Sd();
		r.afterEach(() => {
			let e = n.querySelector(".panel-viewport");
			e && (e.scrollTop = 0);
		}), this.app = Co(zc, {
			state: this.#e.state,
			saveSettings: this.#e.configure,
			importHistory: this.#e.importHistory,
			resetLearning: this.#e.resetLearning,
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
};
customElements.get("warmwasser-panel") || customElements.define("warmwasser-panel", Td);
export { Td as WarmwasserPanel, wd as stylesheetUrl };
