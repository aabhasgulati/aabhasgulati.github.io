#!/usr/bin/env python3
"""Exact transcription checks for manuscript certificates; requires SymPy.

These checks verify algebraic identities, not the general nonrepresentability
arguments, the completeness of the literature search, or publication priority.
Run: python3 QuantumCafe/scripts/verify-manuscripts.py
"""
import sympy as s


def zero(value):
    if isinstance(value, s.MatrixBase):
        assert all(s.simplify(s.expand(v)) == 0 for v in value), value
    else:
        assert s.simplify(s.expand(value)) == 0, value


def cp_rank():
    A=s.Matrix([[6,3,3,0],[3,5,1,3],[3,1,5,3],[0,3,3,6]])
    B=s.Matrix([[9,7],[7,9]])
    h=s.sqrt
    U=s.Matrix([[h(3),h(3),0,0],[h(3),0,h(2),0],[0,h(3),1/h(2),h(s.Rational(3,2))],[0,0,3/h(2),h(s.Rational(3,2))]])
    V=s.Matrix([[3,0],[s.Rational(7,3),4*h(2)/3]])
    zero(U*U.T-A);zero(V*V.T-B)
    xi=h(188+8*h(46))/3;eta=h(188-8*h(46))/3
    zeta=h(55+8*h(46))/3;omega=h(55-8*h(46))/3
    Q=s.Matrix([[xi,0,0,omega],[eta,zeta,0,0],[0,omega,xi,0],[0,0,eta,zeta]])
    R=s.Matrix([[27,20,0,1],[20,27,1,0],[0,1,27,20],[1,0,20,27]])
    zero(Q*Q.T-R)
    FL=s.Matrix([[5,5,2],[3,3,6],[4,1,1],[3,0,3],[1,4,1],[0,3,3],[0,0,0],[0,0,0]])
    E=s.Matrix([[0,0,0,0],[0,0,0,0],[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[1,0,1,0],[0,1,0,1]])
    zero(s.kronecker_product(A,B)-FL*FL.T-E*R*E.T)
    zero(A*s.Matrix([1,-1,-1,1]));assert A.rank()==3
    assert 18*s.sqrt(3)>28
    print('cp-rank: individual factors, radical certificate, kernel and block identity pass')


def cubic():
    X,Y,Z,t=s.symbols('X Y Z t');L=2*X-Y-Z
    F=4*X*L**2+2*t*L*(4*X**2-4*X*Y-(Y-Z)**2)-t**2*(Y-Z)*(12*X**2-12*X*Z-5*Y**2+2*Y*Z+3*Z**2)+t**3*(4+t)*Y*(Y-Z)**2
    for v in (X,Y,Z):zero(s.diff(F,v).subs({X:1,Y:1,Z:1}))
    zero(F.subs(X,0)-t*(Y-Z)**2*(Y*(t**3+4*t**2+5*t+2)+Z*(3*t+2)))
    zero(F.subs(Y,0)-(2*X-Z)**2*(4*(1+t)*X+t*(2+3*t)*Z))
    zero(F.subs(Z,0)-(2*X-(1+t)*Y)**2*(4*(1+t)*X+t*(2+t)*Y))
    zero(F.subs(t,0)-4*X*L**2)
    zero(s.diff(F,t).subs(t,0)-2*L*(4*X**2-4*X*Y-(Y-Z)**2))
    for r in range(1,7):
        m=2*r
        assert s.gcd(Y**m+Z**m,Y**m-Z**m)==1
    print('copositive cubic: stationary zero, three edge factors, degeneration and coprimality pass')


def pcp():
    x=s.symbols('x1:4');y=s.symbols('y1:4');t=s.symbols('t')
    z=[x[i]*y[i] for i in range(3)]
    p=t**2*sum(v**2 for v in z)+(1+t)**2*sum(x[i]**2*y[(i+1)%3]**2 for i in range(3))+sum(x[i]**2*y[(i-1)%3]**2 for i in range(3))-2*(1+t+t**2)*sum(z[i]*z[j] for i in range(3) for j in range(i+1,3))
    for d in range(1,5):
        a=s.Matrix([v**d for v in x]);adict=dict(zip(y,x))
        G=s.expand(p.subs({**{v:v**d for v in x},**{v:v**d for v in y}},simultaneous=True))
        G0=G.subs(t,0);G1=s.diff(G,t).subs(t,0)
        energy=sum(v**4 for v in a)-sum(a[i]**2*a[j]**2 for i in range(3) for j in range(i+1,3))
        zero(G.subs(adict)-t**2*energy)
        zero(G0-sum((x[i]**d*y[j]**d-x[j]**d*y[i]**d)**2 for i in range(3) for j in range(i+1,3)))
        w0=s.Matrix([a[1]*a[2],a[2]*a[0],a[0]*a[1]])
        for i in range(3):
            target=a[i]*(a[(i-1)%3]**2-a[(i+1)%3]**2)
            zero(w0.cross(a)[i]-target)
            zero(s.diff(G1,y[i]).subs(adict)/2-d*x[i]**(d-1)*target)
        lam=s.symbols('lambda');w=w0+lam*a
        residual=energy-w.dot(w)
        zero(residual-(sum(v**4 for v in a)-2*sum(a[i]**2*a[j]**2 for i in range(3) for j in range(i+1,3))-6*lam*s.prod(a)-lam**2*a.dot(a)))
    print('PCP: limiting SOS, diagonal energy, perturbation derivatives and correction identity pass (powers 1–4)')


def qubit():
    x,y,z=s.symbols('x y z',real=True);I=s.eye(2)
    rho=s.Matrix([[1+z,x-s.I*y],[x+s.I*y,1-z]])/2;g=1-x*x-y*y-z*z
    zero(rho-rho**2-g*I/4)
    zero(4*s.trace((I-rho)*rho*(I-rho))-g)
    X,Y,U=s.symbols('X Y U',real=True);Z=X+s.I*Y
    lr,li,dr,di=s.symbols('lr li dr di',real=True)
    L=lr+s.I*li;D=dr+s.I*di;gb=2*U-X*X-Y*Y-U*U
    zero(s.expand_complex((Z*L+U*D)*s.conjugate(Z*L+U*D)+gb*L*s.conjugate(L))-U*((2-U)*L*s.conjugate(L)+2*s.re(Z*L*s.conjugate(D))+U*D*s.conjugate(D)))
    print('qubits: matrix square, scalar ball certificate and boundary cancellation pass')


def completion():
    h=s.sqrt;I=s.eye(2);X=s.Matrix([[0,1],[1,0]]);Z=s.diag(1,-1)
    ta=[s.Matrix([s.cos(a*s.pi/3),s.sin(a*s.pi/3)]) for a in range(3)]
    tb=[s.Matrix([-v[1],v[0]]) for v in ta]
    def moment(vs):return sum((s.kronecker_product(v*v.T,v*v.T) for v in vs),s.zeros(4))
    zero(moment(ta)-moment(tb))
    ya=s.Matrix.hstack(*(v.col_join(s.Matrix([int(a==0)])) for a,v in enumerate(ta)))
    ua=s.Matrix.hstack(*(v.col_join(s.Matrix([int(a==0)])) for a,v in enumerate(tb)))
    assert ya.det()!=0 and ua.det()!=0
    A=s.Matrix([[1,1,s.Rational(1,2),0],[1,1,2,2],[2,2,1,1],[0,s.Rational(1,2),1,1]])
    for indices,avec,entry in [([0,1,2],[1,1,2],(1,2)),([1,2,3],[2,1,1],(1,0))]:
        a=s.Matrix(avec);extra=s.zeros(3);extra[entry[0],entry[1]]=s.Rational(3,2)
        zero(A.extract(indices,indices)-a*s.Matrix([1/v for v in a]).T-extra)
    C=Z*X
    M=I.row_join(Z).row_join(C).col_join(Z.row_join(I).row_join(X)).col_join(C.T.row_join(X).row_join(I))
    assert all(v>=0 for v in M.eigenvals())
    PT=s.Matrix(6,6,lambda i,j:M[2*(i//2)+j%2,2*(j//2)+i%2])
    assert min(PT.eigenvals())<0
    x1,x2,x3,y1,y2=s.symbols('x1 x2 x3 y1 y2',real=True)
    zero((x1*x1+x2*x2+x3*x3)*(y1*y1+y2*y2)-2*x1*x2*(y1*y1-y2*y2)-4*x2*x3*y1*y2-(x1*y1-x2*y1+x3*y2)**2-(x1*y2+x2*y2-x3*y1)**2)
    print('completion: cross overlap and ranks, corrected diamond factors, path PPT obstruction and sparse witness pass')


def bosonic():
    from math import isqrt
    for d in range(4,1001):
        q=next(q for q in range(d+1) if q*(q+1)>4*d-2)
        # floor((sqrt(n)-1)/2) = (isqrt(n)-1)//2 for these n.
        B=d-(isqrt(16*d-7)-1)//2
        assert d-q+1==B
    print('bosonic: integer rounding and nonnegative rank parameter pass (dimensions 4–1000)')


if __name__=='__main__':
    for check in (cp_rank,cubic,pcp,qubit,completion,bosonic):check()
    print('All exact certificate checks passed. General proofs still require mathematical review.')
