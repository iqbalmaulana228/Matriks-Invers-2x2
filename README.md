# Invers Matriks 2×2

Program JavaScript sederhana untuk menghitung determinan, adjoin, dan invers matriks berordo 2×2.

## Formula

Untuk matriks:

```text
| a  b |
| c  d |
```

Determinan adalah `ad - bc`. Jika determinan tidak nol, invers dihitung dari adjoin dibagi determinan:

```text
1        |  d  -b |
────── × | -c   a |
ad - bc
```

## Run

```bash
node invers.js
node --test
```

Contoh matriks yang digunakan saat ini adalah `[[2, 2], [3, 1]]`. Program menolak input yang bukan matriks 2×2 berisi angka finite dan mengembalikan pesan ketika determinan bernilai nol. Pengujian memakai test runner bawaan Node.js.
