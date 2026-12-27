#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Atomorbitale: radiale Wahrscheinlichkeitsdichte und Überlapp
============================================================
Interaktive Applikation zur Übung "Ausdehnung der Orbitale, Schalen und Überlapp".

Benötigt nur numpy und matplotlib:
    pip install numpy matplotlib
Starten mit:
    python orbitale.py

Alle Längen in Einheiten des Bohrschen Radius a_B = 52.9 pm,
alle Energien in eV.
"""
import numpy as np
import matplotlib

# --- Interaktives Backend sicherstellen -------------------------------
# Spyder verwendet standardmaessig das "Inline"-Backend, das nur ein
# statisches Bild erzeugt. Die Schieberegler brauchen ein echtes Fenster.
import os
import sys
import importlib.util


def _verfuegbar(modulname):
    try:
        return importlib.util.find_spec(modulname) is not None
    except Exception:
        return False


def _gui_backend_setzen():
    if sys.platform.startswith("linux") and not os.environ.get("DISPLAY"):
        return                                    # kein Bildschirm vorhanden
    kandidaten = [("QtAgg", ("PyQt6", "PySide6", "PyQt5", "PySide2")),
                  ("TkAgg", ("tkinter",))]
    if sys.platform == "darwin":
        kandidaten.append(("MacOSX", ()))
    for backend, module in kandidaten:
        if module and not any(_verfuegbar(m) for m in module):
            continue
        try:
            matplotlib.use(backend, force=True)
            return
        except Exception:
            continue


_bk = matplotlib.get_backend().lower()
if ("inline" in _bk) or (_bk == "agg"):
    _gui_backend_setzen()

import matplotlib.pyplot as plt
from matplotlib.widgets import Slider

if ("inline" in matplotlib.get_backend().lower()
        or matplotlib.get_backend().lower() == "agg"):
    print("\n" + "="*70)
    print("HINWEIS: Das aktuelle Grafik-Backend erzeugt nur ein statisches")
    print("Bild, die Schieberegler lassen sich dann nicht bedienen.")
    print("In Spyder: in der Konsole  %matplotlib qt  eingeben und das")
    print("Skript erneut starten, oder unter")
    print("  Tools > Preferences > IPython console > Graphics")
    print("das Backend von 'Inline' auf 'Automatic' umstellen und den")
    print("Kernel neu starten. Ausserhalb von Spyder:  python orbitale.py")
    print("="*70 + "\n")

A_B_PM = 52.9177            # Bohrscher Radius in pm
RY = 13.6057                # Rydberg-Energie in eV

# ---------------------------------------------------------------------
# Radialfunktionen des wasserstoffähnlichen Atoms (a_B = 1)
# ---------------------------------------------------------------------
def laguerre(k, alpha, x):
    """Zugeordnetes Laguerre-Polynom L_k^alpha(x) über Rekursion."""
    if k == 0:
        return np.ones_like(x)
    Lm1, L = np.ones_like(x), 1.0 + alpha - x
    for j in range(1, k):
        Lm1, L = L, ((2*j + 1 + alpha - x)*L - (j + alpha)*Lm1)/(j + 1)
    return L

def R_nl(r, n, l, Z=1.0):
    """Radialer Anteil der Wellenfunktion, normiert: int r^2 R^2 dr = 1."""
    rho = 2.0*Z*r/n
    norm = np.sqrt((2.0*Z/n)**3 * _fact(n - l - 1)/(2.0*n*_fact(n + l)))
    return norm*np.exp(-rho/2)*rho**l*laguerre(n - l - 1, 2*l + 1, rho)

def _fact(k):
    out = 1.0
    for j in range(2, int(k) + 1):
        out *= j
    return out

def legendre_P(l, x):
    """Legendre-Polynom P_l(x) über Rekursion."""
    if l == 0:
        return np.ones_like(x)
    Pm1, P = np.ones_like(x), x.copy()
    for j in range(1, l):
        Pm1, P = P, ((2*j + 1)*x*P - j*Pm1)/(j + 1)
    return P

def Y_l0(l, costheta):
    """Kugelflächenfunktion mit m = 0 (reell)."""
    return np.sqrt((2*l + 1)/(4*np.pi))*legendre_P(l, costheta)

def r_erwartung(n, l, Z=1.0):
    return (3*n*n - l*(l + 1))/(2.0*Z)

# ---------------------------------------------------------------------
# Überlappintegral zweier gleicher Orbitale (m = 0) im Abstand D
# ---------------------------------------------------------------------
def overlap(n, l, Z, D, npts=260, span=None):
    """S = int psi_A psi_B d^3r, numerisch in Zylinderkoordinaten."""
    if span is None:
        span = max(6.0*n*n/Z, D) + 10.0/Z
    z = np.linspace(-span, span, 2*npts)
    rho = np.linspace(1e-6, span, npts)
    ZZ, RR = np.meshgrid(z, rho, indexing="ij")

    def psi(zc):
        dz = ZZ - zc
        r = np.sqrt(RR**2 + dz**2)
        r = np.maximum(r, 1e-10)
        return R_nl(r, n, l, Z)*Y_l0(l, dz/r)

    integrand = psi(-D/2)*psi(+D/2)*2*np.pi*RR
    return np.trapezoid(np.trapezoid(integrand, rho, axis=1), z)

# ---------------------------------------------------------------------
# Figur und Bedienelemente
# ---------------------------------------------------------------------
BLUE, RED, GREEN, GREY = "#1F3864", "#C00000", "#1E7B3C", "#808080"

state = dict(n=1, l=0, Z=1.0, r1=0.0, r2=1.0, D=1.4)

fig = plt.figure(figsize=(14.5, 8.0))
fig.canvas.manager.set_window_title("Atomorbitale: Ausdehnung und Überlapp")
axP = fig.add_axes([0.07, 0.42, 0.52, 0.50])
axO = fig.add_axes([0.66, 0.42, 0.31, 0.50])
axT = fig.add_axes([0.07, 0.03, 0.52, 0.33]); axT.axis("off")

s_n  = Slider(fig.add_axes([0.70, 0.30, 0.25, 0.03]), "$n$", 1, 6,
              valinit=1, valstep=1, color=BLUE)
s_l  = Slider(fig.add_axes([0.70, 0.25, 0.25, 0.03]), "$l$", 0, 5,
              valinit=0, valstep=1, color=BLUE)
s_Z  = Slider(fig.add_axes([0.70, 0.20, 0.25, 0.03]), "$Z$", 1, 26,
              valinit=1, valstep=1, color=RED)
s_r1 = Slider(fig.add_axes([0.70, 0.13, 0.25, 0.03]), "$r_1\\;[a_B]$", 0, 60,
              valinit=0.0, color=GREEN)
s_r2 = Slider(fig.add_axes([0.70, 0.08, 0.25, 0.03]), "$r_2\\;[a_B]$", 0, 60,
              valinit=1.0, color=GREEN)
s_D  = Slider(fig.add_axes([0.70, 0.03, 0.25, 0.03]), "$D\\;[a_B]$", 0.2, 12,
              valinit=1.4, color="#BF8F00")

_updating = False


def _rescale(slider, lo, hi, step=False):
    """Wertebereich eines Reglers anpassen und den Wert relativ mitnehmen."""
    alt_lo, alt_hi = slider.valmin, slider.valmax
    frac = (slider.val - alt_lo)/(alt_hi - alt_lo) if alt_hi > alt_lo else 0.0
    slider.valmin, slider.valmax = lo, hi
    slider.ax.set_xlim(lo, hi)
    neu = lo + frac*(hi - lo)
    if step:
        neu = round(neu)
    slider.set_val(min(max(neu, lo), hi))


def _bereiche_anpassen(n, Z):
    """Regler fuer r und D an die Groesse des Orbitals anpassen."""
    global _updating
    r_max = max(4.0*n*n/Z, 1.0)
    d_max = max(6.0*n*n/Z, 3.0)
    if abs(s_r2.valmax - r_max) < 1e-9 and abs(s_D.valmax - d_max) < 1e-9:
        return False
    _updating = True
    _rescale(s_r1, 0.0, r_max)
    _rescale(s_r2, 0.0, r_max)
    _rescale(s_D, max(0.05, 0.1/Z), d_max)
    _updating = False
    return True


def draw(_=None):
    if _updating:
        return
    n, Z = int(s_n.val), float(s_Z.val)
    if s_l.valmax != max(n - 1, 0):
        _l_alt = int(s_l.val)
        s_l.valmax = max(n - 1, 0)
        s_l.ax.set_xlim(0, max(n - 1, 1))
        if _l_alt > n - 1:
            s_l.set_val(n - 1)
    l = min(int(s_l.val), n - 1)
    if _bereiche_anpassen(n, Z):
        pass
    r1, r2 = sorted((float(s_r1.val), float(s_r2.val)))
    D = float(s_D.val)

    # ---------------- linkes Panel: radiale Verteilung -------------
    axP.clear()
    rmax_plot = max(4.0*n*n/Z, 1.0)
    r = np.linspace(1e-6, rmax_plot, 4000)
    P = (r*R_nl(r, n, l, Z))**2
    axP.plot(r, P, color=BLUE, lw=2.4)
    sel = (r >= r1) & (r <= r2)
    axP.fill_between(r[sel], 0, P[sel], color=GREEN, alpha=0.30)

    i_max = int(np.argmax(P))
    r_mp = r[i_max]
    axP.plot([r_mp, r_mp], [0, P[i_max]], color=RED, ls=(0, (4, 3)), lw=1.8)
    r_mw = r_erwartung(n, l, Z)
    axP.axvline(r_mw, color="#BF8F00", ls=(0, (2, 3)), lw=1.8)

    # Wahrscheinlichkeiten
    dr = r[1] - r[0]
    p_sel = float(np.sum(P[sel])*dr)
    p_tot = float(np.sum(P)*dr)

    axP.set_xlabel(r"$r\;[a_B]$", fontsize=14)
    axP.set_ylabel(r"$P(r)=r^2|R_{n,l}(r)|^2$", fontsize=14)
    axP.set_title(f"$n={n}$, $l={l}$  ({'spdfgh'[l]}),  $Z={int(Z)}$",
                  fontsize=15)
    axP.set_xlim(0, rmax_plot); axP.set_ylim(bottom=0)
    axP.spines[["top", "right"]].set_visible(False)

    # ---------------- rechtes Panel: Überlapp ----------------------
    axO.clear()
    span = max(3.0*n*n/Z, D) + 6.0/Z
    zz = np.linspace(-span, span, 1200)
    for zc, col in ((-D/2, BLUE), (+D/2, RED)):
        rr = np.abs(zz - zc)
        psi = R_nl(np.maximum(rr, 1e-9), n, l, Z) \
              * Y_l0(l, np.sign(zz - zc) if l else np.ones_like(zz))
        axO.plot(zz, psi, color=col, lw=2.0)
    S = overlap(n, l, Z, D)
    axO.axvline(-D/2, color=GREY, lw=1.0, ls=":")
    axO.axvline(+D/2, color=GREY, lw=1.0, ls=":")
    axO.axhline(0, color="black", lw=0.9)
    axO.set_xlabel(r"$z\;[a_B]$", fontsize=14)
    axO.set_ylabel(r"$\psi$ entlang der Achse", fontsize=13)
    axO.set_title(f"Überlapp $S = {S:.4f}$", fontsize=15)
    axO.spines[["top", "right"]].set_visible(False)

    # ---------------- Textfeld -------------------------------------
    axT.clear(); axT.axis("off")
    txt = (
        f"Fenster  $r_1 = {r1:.2f}\\,a_B$   bis   $r_2 = {r2:.2f}\\,a_B$\n"
        f"Wahrscheinlichkeit im Fenster:            $P = {p_sel:.4f}$"
        f"      (Normierungsprobe über alles: {p_tot:.4f})\n\n"
        f"Wahrscheinlichster Radius:   $r_\\mathrm{{max}} = {r_mp:.2f}\\,a_B"
        f" = {r_mp*A_B_PM:.1f}$ pm        (rot gestrichelt)\n"
        f"Erwartungswert:                     "
        f"$\\langle r\\rangle = {r_mw:.2f}\\,a_B = {r_mw*A_B_PM:.1f}$ pm"
        f"        (orange gepunktet)\n\n"
        f"Energie:   $E_{{n}} = -{RY*Z*Z/n**2:.2f}$ eV"
        f"            Kernabstand:  $D = {D:.2f}\\,a_B = {D*A_B_PM:.1f}$ pm"
    )
    axT.text(0, 1, txt, va="top", ha="left", fontsize=13.5,
             family="DejaVu Sans", linespacing=1.6)
    fig.canvas.draw_idle()

for s in (s_n, s_l, s_Z, s_r1, s_r2, s_D):
    s.on_changed(draw)

draw()
plt.show(block=True)
