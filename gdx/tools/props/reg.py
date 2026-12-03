import cv2, numpy as np, sys
orig_p, clean_p, out_p = sys.argv[1:4]
o = cv2.imread(orig_p); c = cv2.imread(clean_p)
H0,W0 = o.shape[:2]
sift = cv2.SIFT_create(8000)
g1 = cv2.cvtColor(o, cv2.COLOR_BGR2GRAY); g2 = cv2.cvtColor(c, cv2.COLOR_BGR2GRAY)
k1,d1 = sift.detectAndCompute(g1,None); k2,d2 = sift.detectAndCompute(g2,None)
m = cv2.BFMatcher().knnMatch(d2,d1,k=2)
good=[a for a,b in m if a.distance<0.7*b.distance]
src=np.float32([k2[a.queryIdx].pt for a in good]); dst=np.float32([k1[a.trainIdx].pt for a in good])
H,inl=cv2.findHomography(src,dst,cv2.RANSAC,3.0)
print(len(good), inl.sum()); print(H)
w=cv2.warpPerspective(c,H,(W0,H0),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
cv2.imwrite(out_p,w)
d=np.abs(w.astype(int)-o.astype(int)).sum(2)
cv2.imwrite(out_p.replace('.png','_diff.png'), np.clip(d,0,255).astype(np.uint8))
