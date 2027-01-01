// Natural-voice recordings served as static files from public/audio/.
// The MP3s (~184 MB) are not committed to GitHub; see README "Audio files".
// Ids must match buildTracks() in Audio.tsx.
const a0 = `${import.meta.env.BASE_URL}audio/mission.mp3`;
const a1 = `${import.meta.env.BASE_URL}audio/guide-g-network-0.mp3`;
const a2 = `${import.meta.env.BASE_URL}audio/guide-g-network-1.mp3`;
const a3 = `${import.meta.env.BASE_URL}audio/guide-g-network-2.mp3`;
const a4 = `${import.meta.env.BASE_URL}audio/guide-g-network-3.mp3`;
const a5 = `${import.meta.env.BASE_URL}audio/guide-g-network-4.mp3`;
const a6 = `${import.meta.env.BASE_URL}audio/guide-g-network-5.mp3`;
const a7 = `${import.meta.env.BASE_URL}audio/guide-g-subnet-0.mp3`;
const a8 = `${import.meta.env.BASE_URL}audio/guide-g-subnet-1.mp3`;
const a9 = `${import.meta.env.BASE_URL}audio/guide-g-subnet-2.mp3`;
const a10 = `${import.meta.env.BASE_URL}audio/guide-g-subnet-3.mp3`;
const a11 = `${import.meta.env.BASE_URL}audio/guide-g-subnet-4.mp3`;
const a12 = `${import.meta.env.BASE_URL}audio/guide-g-purview-0.mp3`;
const a13 = `${import.meta.env.BASE_URL}audio/guide-g-purview-1.mp3`;
const a14 = `${import.meta.env.BASE_URL}audio/guide-g-purview-2.mp3`;
const a15 = `${import.meta.env.BASE_URL}audio/guide-g-purview-3.mp3`;
const a16 = `${import.meta.env.BASE_URL}audio/guide-g-purview-4.mp3`;
const a17 = `${import.meta.env.BASE_URL}audio/guide-g-purview-5.mp3`;
const a18 = `${import.meta.env.BASE_URL}audio/guide-g-dspm-0.mp3`;
const a19 = `${import.meta.env.BASE_URL}audio/guide-g-dspm-1.mp3`;
const a20 = `${import.meta.env.BASE_URL}audio/guide-g-dspm-2.mp3`;
const a21 = `${import.meta.env.BASE_URL}audio/guide-g-dspm-3.mp3`;
const a22 = `${import.meta.env.BASE_URL}audio/guide-g-dspm-4.mp3`;
const a23 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-0.mp3`;
const a24 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-1.mp3`;
const a25 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-2.mp3`;
const a26 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-3.mp3`;
const a27 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-4.mp3`;
const a28 = `${import.meta.env.BASE_URL}audio/guide-g-aisec-5.mp3`;
const a29 = `${import.meta.env.BASE_URL}audio/guide-g-entra-0.mp3`;
const a30 = `${import.meta.env.BASE_URL}audio/guide-g-entra-1.mp3`;
const a31 = `${import.meta.env.BASE_URL}audio/guide-g-entra-2.mp3`;
const a32 = `${import.meta.env.BASE_URL}audio/guide-g-entra-3.mp3`;
const a33 = `${import.meta.env.BASE_URL}audio/guide-g-entra-4.mp3`;
const a34 = `${import.meta.env.BASE_URL}audio/guide-g-entra-5.mp3`;
const a35 = `${import.meta.env.BASE_URL}audio/guide-g-zerotrust-0.mp3`;
const a36 = `${import.meta.env.BASE_URL}audio/guide-g-zerotrust-1.mp3`;
const a37 = `${import.meta.env.BASE_URL}audio/guide-g-zerotrust-2.mp3`;
const a38 = `${import.meta.env.BASE_URL}audio/guide-g-zerotrust-3.mp3`;
const a39 = `${import.meta.env.BASE_URL}audio/guide-g-zerotrust-4.mp3`;
const a40 = `${import.meta.env.BASE_URL}audio/guide-g-kql-0.mp3`;
const a41 = `${import.meta.env.BASE_URL}audio/guide-g-kql-1.mp3`;
const a42 = `${import.meta.env.BASE_URL}audio/guide-g-kql-2.mp3`;
const a43 = `${import.meta.env.BASE_URL}audio/guide-g-kql-3.mp3`;
const a44 = `${import.meta.env.BASE_URL}audio/guide-g-kql-4.mp3`;
const a45 = `${import.meta.env.BASE_URL}audio/guide-g-grc-0.mp3`;
const a46 = `${import.meta.env.BASE_URL}audio/guide-g-grc-1.mp3`;
const a47 = `${import.meta.env.BASE_URL}audio/guide-g-grc-2.mp3`;
const a48 = `${import.meta.env.BASE_URL}audio/guide-g-grc-3.mp3`;
const a49 = `${import.meta.env.BASE_URL}audio/guide-g-grc-4.mp3`;
const a50 = `${import.meta.env.BASE_URL}audio/overview-o-ccna-topics.mp3`;
const a51 = `${import.meta.env.BASE_URL}audio/overview-o-ccna-v2.mp3`;
const a52 = `${import.meta.env.BASE_URL}audio/overview-o-sc401.mp3`;
const a53 = `${import.meta.env.BASE_URL}audio/overview-o-dspm.mp3`;
const a54 = `${import.meta.env.BASE_URL}audio/overview-o-secai.mp3`;
const a55 = `${import.meta.env.BASE_URL}audio/overview-o-sc300.mp3`;
const a56 = `${import.meta.env.BASE_URL}audio/overview-o-sc100.mp3`;
const a57 = `${import.meta.env.BASE_URL}audio/overview-o-nist207.mp3`;
const a58 = `${import.meta.env.BASE_URL}audio/overview-o-cissp-outline.mp3`;
const a59 = `${import.meta.env.BASE_URL}audio/overview-o-atlas.mp3`;
const a60 = `${import.meta.env.BASE_URL}audio/overview-b-ccna-guide.mp3`;
const a61 = `${import.meta.env.BASE_URL}audio/overview-b-cissp-guide.mp3`;
const a62 = `${import.meta.env.BASE_URL}audio/overview-c-nist-csf.mp3`;
const a63 = `${import.meta.env.BASE_URL}audio/overview-c-nist-airmf.mp3`;
const a64 = `${import.meta.env.BASE_URL}audio/overview-c-owasp-llm.mp3`;
const a65 = `${import.meta.env.BASE_URL}audio/overview-c-mas-trm.mp3`;
const a66 = `${import.meta.env.BASE_URL}audio/overview-c-pdpa.mp3`;
const a67 = `${import.meta.env.BASE_URL}audio/overview-c-sc500.mp3`;
const a68 = `${import.meta.env.BASE_URL}audio/overview-c-ccsp.mp3`;
const a69 = `${import.meta.env.BASE_URL}audio/overview-c-insider.mp3`;
const a70 = `${import.meta.env.BASE_URL}audio/overview-c-endpoint-dlp.mp3`;
const a71 = `${import.meta.env.BASE_URL}audio/overview-c-sentinel.mp3`;
const a72 = `${import.meta.env.BASE_URL}audio/overview-c-attack.mp3`;
const a73 = `${import.meta.env.BASE_URL}audio/overview-c-ztmm.mp3`;
const a74 = `${import.meta.env.BASE_URL}audio/overview-c-crypto.mp3`;
const a75 = `${import.meta.env.BASE_URL}audio/overview-c-cloud-data.mp3`;
const a76 = `${import.meta.env.BASE_URL}audio/overview-c-agent-id.mp3`;
const a77 = `${import.meta.env.BASE_URL}audio/guide-c-portfolio-0.mp3`;
const a78 = `${import.meta.env.BASE_URL}audio/guide-c-portfolio-1.mp3`;
const a79 = `${import.meta.env.BASE_URL}audio/guide-c-portfolio-2.mp3`;
const a80 = `${import.meta.env.BASE_URL}audio/guide-c-portfolio-3.mp3`;
const a81 = `${import.meta.env.BASE_URL}audio/step-ccna-1.mp3`;
const a82 = `${import.meta.env.BASE_URL}audio/step-ccna-2.mp3`;
const a83 = `${import.meta.env.BASE_URL}audio/step-ccna-3.mp3`;
const a84 = `${import.meta.env.BASE_URL}audio/step-ccna-4.mp3`;
const a85 = `${import.meta.env.BASE_URL}audio/step-ccna-5.mp3`;
const a86 = `${import.meta.env.BASE_URL}audio/step-ccna-6.mp3`;
const a87 = `${import.meta.env.BASE_URL}audio/step-ccna-7.mp3`;
const a88 = `${import.meta.env.BASE_URL}audio/step-ccna-8.mp3`;
const a89 = `${import.meta.env.BASE_URL}audio/step-sc401-1.mp3`;
const a90 = `${import.meta.env.BASE_URL}audio/step-sc401-2.mp3`;
const a91 = `${import.meta.env.BASE_URL}audio/step-sc401-3.mp3`;
const a92 = `${import.meta.env.BASE_URL}audio/step-sc401-4.mp3`;
const a93 = `${import.meta.env.BASE_URL}audio/step-sc401-5.mp3`;
const a94 = `${import.meta.env.BASE_URL}audio/step-sc401-6.mp3`;
const a95 = `${import.meta.env.BASE_URL}audio/step-sc401-7.mp3`;
const a96 = `${import.meta.env.BASE_URL}audio/step-secai-1.mp3`;
const a97 = `${import.meta.env.BASE_URL}audio/step-secai-2.mp3`;
const a98 = `${import.meta.env.BASE_URL}audio/step-secai-3.mp3`;
const a99 = `${import.meta.env.BASE_URL}audio/step-secai-4.mp3`;
const a100 = `${import.meta.env.BASE_URL}audio/step-secai-5.mp3`;
const a101 = `${import.meta.env.BASE_URL}audio/step-secai-6.mp3`;
const a102 = `${import.meta.env.BASE_URL}audio/step-secai-7.mp3`;
const a103 = `${import.meta.env.BASE_URL}audio/step-sc300-1.mp3`;
const a104 = `${import.meta.env.BASE_URL}audio/step-sc300-2.mp3`;
const a105 = `${import.meta.env.BASE_URL}audio/step-sc300-3.mp3`;
const a106 = `${import.meta.env.BASE_URL}audio/step-sc300-4.mp3`;
const a107 = `${import.meta.env.BASE_URL}audio/step-sc300-5.mp3`;
const a108 = `${import.meta.env.BASE_URL}audio/step-sc300-6.mp3`;
const a109 = `${import.meta.env.BASE_URL}audio/step-cissp-1.mp3`;
const a110 = `${import.meta.env.BASE_URL}audio/step-cissp-2.mp3`;
const a111 = `${import.meta.env.BASE_URL}audio/step-cissp-3.mp3`;
const a112 = `${import.meta.env.BASE_URL}audio/step-cissp-4.mp3`;
const a113 = `${import.meta.env.BASE_URL}audio/step-cissp-5.mp3`;
const a114 = `${import.meta.env.BASE_URL}audio/step-cissp-6.mp3`;
const a115 = `${import.meta.env.BASE_URL}audio/step-cissp-7.mp3`;
const a116 = `${import.meta.env.BASE_URL}audio/step-sc500-1.mp3`;
const a117 = `${import.meta.env.BASE_URL}audio/step-sc500-2.mp3`;
const a118 = `${import.meta.env.BASE_URL}audio/step-sc500-3.mp3`;
const a119 = `${import.meta.env.BASE_URL}audio/step-sc500-4.mp3`;
const a120 = `${import.meta.env.BASE_URL}audio/step-sc500-5.mp3`;
const a121 = `${import.meta.env.BASE_URL}audio/step-sc500-6.mp3`;
const a122 = `${import.meta.env.BASE_URL}audio/step-sc100-1.mp3`;
const a123 = `${import.meta.env.BASE_URL}audio/step-sc100-2.mp3`;
const a124 = `${import.meta.env.BASE_URL}audio/step-sc100-3.mp3`;
const a125 = `${import.meta.env.BASE_URL}audio/step-sc100-4.mp3`;
const a126 = `${import.meta.env.BASE_URL}audio/step-sc100-5.mp3`;
const a127 = `${import.meta.env.BASE_URL}audio/step-ccsp-1.mp3`;
const a128 = `${import.meta.env.BASE_URL}audio/step-ccsp-2.mp3`;
const a129 = `${import.meta.env.BASE_URL}audio/step-ccsp-3.mp3`;
const a130 = `${import.meta.env.BASE_URL}audio/step-ccsp-4.mp3`;
const a131 = `${import.meta.env.BASE_URL}audio/step-ccsp-5.mp3`;
const a132 = `${import.meta.env.BASE_URL}audio/step-prin-1.mp3`;
const a133 = `${import.meta.env.BASE_URL}audio/step-prin-2.mp3`;
const a134 = `${import.meta.env.BASE_URL}audio/step-prin-3.mp3`;
const a135 = `${import.meta.env.BASE_URL}audio/step-prin-4.mp3`;
const a136 = `${import.meta.env.BASE_URL}audio/report-r1.mp3`;
const a137 = `${import.meta.env.BASE_URL}audio/report-r2.mp3`;
const a138 = `${import.meta.env.BASE_URL}audio/report-r3.mp3`;
const a139 = `${import.meta.env.BASE_URL}audio/report-r4.mp3`;
const a140 = `${import.meta.env.BASE_URL}audio/report-r5.mp3`;
const a141 = `${import.meta.env.BASE_URL}audio/report-r6.mp3`;
const a142 = `${import.meta.env.BASE_URL}audio/report-r7.mp3`;
const a143 = `${import.meta.env.BASE_URL}audio/report-r8.mp3`;
const a144 = `${import.meta.env.BASE_URL}audio/sound-check.mp3`;
const a145 = `${import.meta.env.BASE_URL}audio/beginner-0-1.mp3`;
const a146 = `${import.meta.env.BASE_URL}audio/beginner-0-2.mp3`;
const a147 = `${import.meta.env.BASE_URL}audio/beginner-0-3.mp3`;
const a148 = `${import.meta.env.BASE_URL}audio/beginner-1-1.mp3`;
const a149 = `${import.meta.env.BASE_URL}audio/beginner-1-2.mp3`;
const a150 = `${import.meta.env.BASE_URL}audio/beginner-1-3.mp3`;
const a151 = `${import.meta.env.BASE_URL}audio/beginner-2-1.mp3`;
const a152 = `${import.meta.env.BASE_URL}audio/beginner-2-2.mp3`;
const a153 = `${import.meta.env.BASE_URL}audio/beginner-2-3.mp3`;
const a154 = `${import.meta.env.BASE_URL}audio/beginner-3-1.mp3`;
const a155 = `${import.meta.env.BASE_URL}audio/beginner-3-2.mp3`;
const a156 = `${import.meta.env.BASE_URL}audio/beginner-3-3.mp3`;
const a157 = `${import.meta.env.BASE_URL}audio/beginner-4-1.mp3`;
const a158 = `${import.meta.env.BASE_URL}audio/beginner-4-2.mp3`;
const a159 = `${import.meta.env.BASE_URL}audio/beginner-4-3.mp3`;
const a160 = `${import.meta.env.BASE_URL}audio/beginner-5-1.mp3`;
const a161 = `${import.meta.env.BASE_URL}audio/beginner-5-2.mp3`;
const a162 = `${import.meta.env.BASE_URL}audio/beginner-5-3.mp3`;
const a163 = `${import.meta.env.BASE_URL}audio/beginner-6-1.mp3`;
const a164 = `${import.meta.env.BASE_URL}audio/beginner-6-2.mp3`;
const a165 = `${import.meta.env.BASE_URL}audio/beginner-6-3.mp3`;
const a166 = `${import.meta.env.BASE_URL}audio/beginner-7-1.mp3`;
const a167 = `${import.meta.env.BASE_URL}audio/beginner-7-2.mp3`;
const a168 = `${import.meta.env.BASE_URL}audio/beginner-7-3.mp3`;
const a169 = `${import.meta.env.BASE_URL}audio/beginner-8-1.mp3`;
const a170 = `${import.meta.env.BASE_URL}audio/beginner-8-2.mp3`;
const a171 = `${import.meta.env.BASE_URL}audio/beginner-8-3.mp3`;
const a172 = `${import.meta.env.BASE_URL}audio/beginner-0-c1.mp3`;
const a173 = `${import.meta.env.BASE_URL}audio/beginner-0-c2.mp3`;
const a174 = `${import.meta.env.BASE_URL}audio/beginner-0-c3.mp3`;
const a175 = `${import.meta.env.BASE_URL}audio/beginner-0-c4.mp3`;
const a176 = `${import.meta.env.BASE_URL}audio/beginner-0-c5.mp3`;
const a177 = `${import.meta.env.BASE_URL}audio/beginner-0-c6.mp3`;
const a178 = `${import.meta.env.BASE_URL}audio/beginner-0-c7.mp3`;
const a179 = `${import.meta.env.BASE_URL}audio/beginner-0-c8.mp3`;
const a180 = `${import.meta.env.BASE_URL}audio/beginner-0-c9.mp3`;
const a181 = `${import.meta.env.BASE_URL}audio/beginner-0-c10.mp3`;
const a182 = `${import.meta.env.BASE_URL}audio/beginner-0-c11.mp3`;
const a183 = `${import.meta.env.BASE_URL}audio/beginner-0-c12.mp3`;
const a184 = `${import.meta.env.BASE_URL}audio/beginner-0-c13.mp3`;
const a185 = `${import.meta.env.BASE_URL}audio/beginner-0-c14.mp3`;
const a186 = `${import.meta.env.BASE_URL}audio/beginner-0-c15.mp3`;
const a187 = `${import.meta.env.BASE_URL}audio/beginner-0-c16.mp3`;
const a188 = `${import.meta.env.BASE_URL}audio/beginner-0-c17.mp3`;
const a189 = `${import.meta.env.BASE_URL}audio/beginner-1-c1.mp3`;
const a190 = `${import.meta.env.BASE_URL}audio/beginner-1-c2.mp3`;
const a191 = `${import.meta.env.BASE_URL}audio/beginner-1-c3.mp3`;
const a192 = `${import.meta.env.BASE_URL}audio/beginner-1-c4.mp3`;
const a193 = `${import.meta.env.BASE_URL}audio/beginner-1-c5.mp3`;
const a194 = `${import.meta.env.BASE_URL}audio/beginner-1-c6.mp3`;
const a195 = `${import.meta.env.BASE_URL}audio/beginner-1-c7.mp3`;
const a196 = `${import.meta.env.BASE_URL}audio/beginner-1-c8.mp3`;
const a197 = `${import.meta.env.BASE_URL}audio/beginner-1-c9.mp3`;
const a198 = `${import.meta.env.BASE_URL}audio/beginner-1-c10.mp3`;
const a199 = `${import.meta.env.BASE_URL}audio/beginner-1-c11.mp3`;
const a200 = `${import.meta.env.BASE_URL}audio/beginner-1-c12.mp3`;
const a201 = `${import.meta.env.BASE_URL}audio/beginner-1-c13.mp3`;
const a202 = `${import.meta.env.BASE_URL}audio/beginner-1-c14.mp3`;
const a203 = `${import.meta.env.BASE_URL}audio/beginner-1-c15.mp3`;
const a204 = `${import.meta.env.BASE_URL}audio/beginner-1-c16.mp3`;
const a205 = `${import.meta.env.BASE_URL}audio/beginner-1-c17.mp3`;
const a206 = `${import.meta.env.BASE_URL}audio/beginner-2-c1.mp3`;
const a207 = `${import.meta.env.BASE_URL}audio/beginner-2-c2.mp3`;
const a208 = `${import.meta.env.BASE_URL}audio/beginner-2-c3.mp3`;
const a209 = `${import.meta.env.BASE_URL}audio/beginner-2-c4.mp3`;
const a210 = `${import.meta.env.BASE_URL}audio/beginner-2-c5.mp3`;
const a211 = `${import.meta.env.BASE_URL}audio/beginner-2-c6.mp3`;
const a212 = `${import.meta.env.BASE_URL}audio/beginner-2-c7.mp3`;
const a213 = `${import.meta.env.BASE_URL}audio/beginner-2-c8.mp3`;
const a214 = `${import.meta.env.BASE_URL}audio/beginner-2-c9.mp3`;
const a215 = `${import.meta.env.BASE_URL}audio/beginner-2-c10.mp3`;
const a216 = `${import.meta.env.BASE_URL}audio/beginner-2-c11.mp3`;
const a217 = `${import.meta.env.BASE_URL}audio/beginner-2-c12.mp3`;
const a218 = `${import.meta.env.BASE_URL}audio/beginner-2-c13.mp3`;
const a219 = `${import.meta.env.BASE_URL}audio/beginner-2-c14.mp3`;
const a220 = `${import.meta.env.BASE_URL}audio/beginner-2-c15.mp3`;
const a221 = `${import.meta.env.BASE_URL}audio/beginner-2-c16.mp3`;
const a222 = `${import.meta.env.BASE_URL}audio/beginner-2-c17.mp3`;
const a223 = `${import.meta.env.BASE_URL}audio/beginner-3-c1.mp3`;
const a224 = `${import.meta.env.BASE_URL}audio/beginner-3-c2.mp3`;
const a225 = `${import.meta.env.BASE_URL}audio/beginner-3-c3.mp3`;
const a226 = `${import.meta.env.BASE_URL}audio/beginner-3-c4.mp3`;
const a227 = `${import.meta.env.BASE_URL}audio/beginner-3-c5.mp3`;
const a228 = `${import.meta.env.BASE_URL}audio/beginner-3-c6.mp3`;
const a229 = `${import.meta.env.BASE_URL}audio/beginner-3-c7.mp3`;
const a230 = `${import.meta.env.BASE_URL}audio/beginner-3-c8.mp3`;
const a231 = `${import.meta.env.BASE_URL}audio/beginner-3-c9.mp3`;
const a232 = `${import.meta.env.BASE_URL}audio/beginner-3-c10.mp3`;
const a233 = `${import.meta.env.BASE_URL}audio/beginner-3-c11.mp3`;
const a234 = `${import.meta.env.BASE_URL}audio/beginner-3-c12.mp3`;
const a235 = `${import.meta.env.BASE_URL}audio/beginner-3-c13.mp3`;
const a236 = `${import.meta.env.BASE_URL}audio/beginner-3-c14.mp3`;
const a237 = `${import.meta.env.BASE_URL}audio/beginner-3-c15.mp3`;
const a238 = `${import.meta.env.BASE_URL}audio/beginner-3-c16.mp3`;
const a239 = `${import.meta.env.BASE_URL}audio/beginner-3-c17.mp3`;
const a240 = `${import.meta.env.BASE_URL}audio/beginner-4-c1.mp3`;
const a241 = `${import.meta.env.BASE_URL}audio/beginner-4-c2.mp3`;
const a242 = `${import.meta.env.BASE_URL}audio/beginner-4-c3.mp3`;
const a243 = `${import.meta.env.BASE_URL}audio/beginner-4-c4.mp3`;
const a244 = `${import.meta.env.BASE_URL}audio/beginner-4-c5.mp3`;
const a245 = `${import.meta.env.BASE_URL}audio/beginner-4-c6.mp3`;
const a246 = `${import.meta.env.BASE_URL}audio/beginner-4-c7.mp3`;
const a247 = `${import.meta.env.BASE_URL}audio/beginner-4-c8.mp3`;
const a248 = `${import.meta.env.BASE_URL}audio/beginner-4-c9.mp3`;
const a249 = `${import.meta.env.BASE_URL}audio/beginner-4-c10.mp3`;
const a250 = `${import.meta.env.BASE_URL}audio/beginner-4-c11.mp3`;
const a251 = `${import.meta.env.BASE_URL}audio/beginner-4-c12.mp3`;
const a252 = `${import.meta.env.BASE_URL}audio/beginner-4-c13.mp3`;
const a253 = `${import.meta.env.BASE_URL}audio/beginner-4-c14.mp3`;
const a254 = `${import.meta.env.BASE_URL}audio/beginner-4-c15.mp3`;
const a255 = `${import.meta.env.BASE_URL}audio/beginner-4-c16.mp3`;
const a256 = `${import.meta.env.BASE_URL}audio/beginner-4-c17.mp3`;
const a257 = `${import.meta.env.BASE_URL}audio/beginner-5-c1.mp3`;
const a258 = `${import.meta.env.BASE_URL}audio/beginner-5-c2.mp3`;
const a259 = `${import.meta.env.BASE_URL}audio/beginner-5-c3.mp3`;
const a260 = `${import.meta.env.BASE_URL}audio/beginner-5-c4.mp3`;
const a261 = `${import.meta.env.BASE_URL}audio/beginner-5-c5.mp3`;
const a262 = `${import.meta.env.BASE_URL}audio/beginner-5-c6.mp3`;
const a263 = `${import.meta.env.BASE_URL}audio/beginner-5-c7.mp3`;
const a264 = `${import.meta.env.BASE_URL}audio/beginner-5-c8.mp3`;
const a265 = `${import.meta.env.BASE_URL}audio/beginner-5-c9.mp3`;
const a266 = `${import.meta.env.BASE_URL}audio/beginner-5-c10.mp3`;
const a267 = `${import.meta.env.BASE_URL}audio/beginner-5-c11.mp3`;
const a268 = `${import.meta.env.BASE_URL}audio/beginner-5-c12.mp3`;
const a269 = `${import.meta.env.BASE_URL}audio/beginner-5-c13.mp3`;
const a270 = `${import.meta.env.BASE_URL}audio/beginner-5-c14.mp3`;
const a271 = `${import.meta.env.BASE_URL}audio/beginner-5-c15.mp3`;
const a272 = `${import.meta.env.BASE_URL}audio/beginner-5-c16.mp3`;
const a273 = `${import.meta.env.BASE_URL}audio/beginner-5-c17.mp3`;
const a274 = `${import.meta.env.BASE_URL}audio/beginner-6-c1.mp3`;
const a275 = `${import.meta.env.BASE_URL}audio/beginner-6-c2.mp3`;
const a276 = `${import.meta.env.BASE_URL}audio/beginner-6-c3.mp3`;
const a277 = `${import.meta.env.BASE_URL}audio/beginner-6-c4.mp3`;
const a278 = `${import.meta.env.BASE_URL}audio/beginner-6-c5.mp3`;
const a279 = `${import.meta.env.BASE_URL}audio/beginner-6-c6.mp3`;
const a280 = `${import.meta.env.BASE_URL}audio/beginner-6-c7.mp3`;
const a281 = `${import.meta.env.BASE_URL}audio/beginner-6-c8.mp3`;
const a282 = `${import.meta.env.BASE_URL}audio/beginner-6-c9.mp3`;
const a283 = `${import.meta.env.BASE_URL}audio/beginner-6-c10.mp3`;
const a284 = `${import.meta.env.BASE_URL}audio/beginner-6-c11.mp3`;
const a285 = `${import.meta.env.BASE_URL}audio/beginner-6-c12.mp3`;
const a286 = `${import.meta.env.BASE_URL}audio/beginner-6-c13.mp3`;
const a287 = `${import.meta.env.BASE_URL}audio/beginner-6-c14.mp3`;
const a288 = `${import.meta.env.BASE_URL}audio/beginner-6-c15.mp3`;
const a289 = `${import.meta.env.BASE_URL}audio/beginner-6-c16.mp3`;
const a290 = `${import.meta.env.BASE_URL}audio/beginner-6-c17.mp3`;
const a291 = `${import.meta.env.BASE_URL}audio/beginner-7-c1.mp3`;
const a292 = `${import.meta.env.BASE_URL}audio/beginner-7-c2.mp3`;
const a293 = `${import.meta.env.BASE_URL}audio/beginner-7-c3.mp3`;
const a294 = `${import.meta.env.BASE_URL}audio/beginner-7-c4.mp3`;
const a295 = `${import.meta.env.BASE_URL}audio/beginner-7-c5.mp3`;
const a296 = `${import.meta.env.BASE_URL}audio/beginner-7-c6.mp3`;
const a297 = `${import.meta.env.BASE_URL}audio/beginner-7-c7.mp3`;
const a298 = `${import.meta.env.BASE_URL}audio/beginner-7-c8.mp3`;
const a299 = `${import.meta.env.BASE_URL}audio/beginner-7-c9.mp3`;
const a300 = `${import.meta.env.BASE_URL}audio/beginner-7-c10.mp3`;
const a301 = `${import.meta.env.BASE_URL}audio/beginner-7-c11.mp3`;
const a302 = `${import.meta.env.BASE_URL}audio/beginner-7-c12.mp3`;
const a303 = `${import.meta.env.BASE_URL}audio/beginner-7-c13.mp3`;
const a304 = `${import.meta.env.BASE_URL}audio/beginner-7-c14.mp3`;
const a305 = `${import.meta.env.BASE_URL}audio/beginner-7-c15.mp3`;
const a306 = `${import.meta.env.BASE_URL}audio/beginner-7-c16.mp3`;
const a307 = `${import.meta.env.BASE_URL}audio/beginner-7-c17.mp3`;
const a308 = `${import.meta.env.BASE_URL}audio/beginner-8-c1.mp3`;
const a309 = `${import.meta.env.BASE_URL}audio/beginner-8-c2.mp3`;
const a310 = `${import.meta.env.BASE_URL}audio/beginner-8-c3.mp3`;
const a311 = `${import.meta.env.BASE_URL}audio/beginner-8-c4.mp3`;
const a312 = `${import.meta.env.BASE_URL}audio/beginner-8-c5.mp3`;
const a313 = `${import.meta.env.BASE_URL}audio/beginner-8-c6.mp3`;
const a314 = `${import.meta.env.BASE_URL}audio/beginner-8-c7.mp3`;
const a315 = `${import.meta.env.BASE_URL}audio/beginner-8-c8.mp3`;
const a316 = `${import.meta.env.BASE_URL}audio/beginner-8-c9.mp3`;
const a317 = `${import.meta.env.BASE_URL}audio/beginner-8-c10.mp3`;
const a318 = `${import.meta.env.BASE_URL}audio/beginner-8-c11.mp3`;
const a319 = `${import.meta.env.BASE_URL}audio/beginner-8-c12.mp3`;
const a320 = `${import.meta.env.BASE_URL}audio/beginner-8-c13.mp3`;
const a321 = `${import.meta.env.BASE_URL}audio/beginner-8-c14.mp3`;
const a322 = `${import.meta.env.BASE_URL}audio/beginner-8-c15.mp3`;
const a323 = `${import.meta.env.BASE_URL}audio/beginner-8-c16.mp3`;
const a324 = `${import.meta.env.BASE_URL}audio/beginner-8-c17.mp3`;

export const AUDIO_FILES: Record<string, string> = {
  "mission": a0,
  "guide:g-network:0": a1,
  "guide:g-network:1": a2,
  "guide:g-network:2": a3,
  "guide:g-network:3": a4,
  "guide:g-network:4": a5,
  "guide:g-network:5": a6,
  "guide:g-subnet:0": a7,
  "guide:g-subnet:1": a8,
  "guide:g-subnet:2": a9,
  "guide:g-subnet:3": a10,
  "guide:g-subnet:4": a11,
  "guide:g-purview:0": a12,
  "guide:g-purview:1": a13,
  "guide:g-purview:2": a14,
  "guide:g-purview:3": a15,
  "guide:g-purview:4": a16,
  "guide:g-purview:5": a17,
  "guide:g-dspm:0": a18,
  "guide:g-dspm:1": a19,
  "guide:g-dspm:2": a20,
  "guide:g-dspm:3": a21,
  "guide:g-dspm:4": a22,
  "guide:g-aisec:0": a23,
  "guide:g-aisec:1": a24,
  "guide:g-aisec:2": a25,
  "guide:g-aisec:3": a26,
  "guide:g-aisec:4": a27,
  "guide:g-aisec:5": a28,
  "guide:g-entra:0": a29,
  "guide:g-entra:1": a30,
  "guide:g-entra:2": a31,
  "guide:g-entra:3": a32,
  "guide:g-entra:4": a33,
  "guide:g-entra:5": a34,
  "guide:g-zerotrust:0": a35,
  "guide:g-zerotrust:1": a36,
  "guide:g-zerotrust:2": a37,
  "guide:g-zerotrust:3": a38,
  "guide:g-zerotrust:4": a39,
  "guide:g-kql:0": a40,
  "guide:g-kql:1": a41,
  "guide:g-kql:2": a42,
  "guide:g-kql:3": a43,
  "guide:g-kql:4": a44,
  "guide:g-grc:0": a45,
  "guide:g-grc:1": a46,
  "guide:g-grc:2": a47,
  "guide:g-grc:3": a48,
  "guide:g-grc:4": a49,
  "overview:o-ccna-topics": a50,
  "overview:o-ccna-v2": a51,
  "overview:o-sc401": a52,
  "overview:o-dspm": a53,
  "overview:o-secai": a54,
  "overview:o-sc300": a55,
  "overview:o-sc100": a56,
  "overview:o-nist207": a57,
  "overview:o-cissp-outline": a58,
  "overview:o-atlas": a59,
  "overview:b-ccna-guide": a60,
  "overview:b-cissp-guide": a61,
  "overview:c-nist-csf": a62,
  "overview:c-nist-airmf": a63,
  "overview:c-owasp-llm": a64,
  "overview:c-mas-trm": a65,
  "overview:c-pdpa": a66,
  "overview:c-sc500": a67,
  "overview:c-ccsp": a68,
  "overview:c-insider": a69,
  "overview:c-endpoint-dlp": a70,
  "overview:c-sentinel": a71,
  "overview:c-attack": a72,
  "overview:c-ztmm": a73,
  "overview:c-crypto": a74,
  "overview:c-cloud-data": a75,
  "overview:c-agent-id": a76,
  "guide:c-portfolio:0": a77,
  "guide:c-portfolio:1": a78,
  "guide:c-portfolio:2": a79,
  "guide:c-portfolio:3": a80,
  "step:ccna-1": a81,
  "step:ccna-2": a82,
  "step:ccna-3": a83,
  "step:ccna-4": a84,
  "step:ccna-5": a85,
  "step:ccna-6": a86,
  "step:ccna-7": a87,
  "step:ccna-8": a88,
  "step:sc401-1": a89,
  "step:sc401-2": a90,
  "step:sc401-3": a91,
  "step:sc401-4": a92,
  "step:sc401-5": a93,
  "step:sc401-6": a94,
  "step:sc401-7": a95,
  "step:secai-1": a96,
  "step:secai-2": a97,
  "step:secai-3": a98,
  "step:secai-4": a99,
  "step:secai-5": a100,
  "step:secai-6": a101,
  "step:secai-7": a102,
  "step:sc300-1": a103,
  "step:sc300-2": a104,
  "step:sc300-3": a105,
  "step:sc300-4": a106,
  "step:sc300-5": a107,
  "step:sc300-6": a108,
  "step:cissp-1": a109,
  "step:cissp-2": a110,
  "step:cissp-3": a111,
  "step:cissp-4": a112,
  "step:cissp-5": a113,
  "step:cissp-6": a114,
  "step:cissp-7": a115,
  "step:sc500-1": a116,
  "step:sc500-2": a117,
  "step:sc500-3": a118,
  "step:sc500-4": a119,
  "step:sc500-5": a120,
  "step:sc500-6": a121,
  "step:sc100-1": a122,
  "step:sc100-2": a123,
  "step:sc100-3": a124,
  "step:sc100-4": a125,
  "step:sc100-5": a126,
  "step:ccsp-1": a127,
  "step:ccsp-2": a128,
  "step:ccsp-3": a129,
  "step:ccsp-4": a130,
  "step:ccsp-5": a131,
  "step:prin-1": a132,
  "step:prin-2": a133,
  "step:prin-3": a134,
  "step:prin-4": a135,
  "report:r1": a136,
  "report:r2": a137,
  "report:r3": a138,
  "report:r4": a139,
  "report:r5": a140,
  "report:r6": a141,
  "report:r7": a142,
  "report:r8": a143,
  "new:new-0-1": a145,
  "new:new-0-2": a146,
  "new:new-0-3": a147,
  "new:new-1-1": a148,
  "new:new-1-2": a149,
  "new:new-1-3": a150,
  "new:new-2-1": a151,
  "new:new-2-2": a152,
  "new:new-2-3": a153,
  "new:new-3-1": a154,
  "new:new-3-2": a155,
  "new:new-3-3": a156,
  "new:new-4-1": a157,
  "new:new-4-2": a158,
  "new:new-4-3": a159,
  "new:new-5-1": a160,
  "new:new-5-2": a161,
  "new:new-5-3": a162,
  "new:new-6-1": a163,
  "new:new-6-2": a164,
  "new:new-6-3": a165,
  "new:new-7-1": a166,
  "new:new-7-2": a167,
  "new:new-7-3": a168,
  "new:new-8-1": a169,
  "new:new-8-2": a170,
  "new:new-8-3": a171,
  "new:new-0-c1": a172,
  "new:new-0-c2": a173,
  "new:new-0-c3": a174,
  "new:new-0-c4": a175,
  "new:new-0-c5": a176,
  "new:new-0-c6": a177,
  "new:new-0-c7": a178,
  "new:new-0-c8": a179,
  "new:new-0-c9": a180,
  "new:new-0-c10": a181,
  "new:new-0-c11": a182,
  "new:new-0-c12": a183,
  "new:new-0-c13": a184,
  "new:new-0-c14": a185,
  "new:new-0-c15": a186,
  "new:new-0-c16": a187,
  "new:new-0-c17": a188,
  "new:new-1-c1": a189,
  "new:new-1-c2": a190,
  "new:new-1-c3": a191,
  "new:new-1-c4": a192,
  "new:new-1-c5": a193,
  "new:new-1-c6": a194,
  "new:new-1-c7": a195,
  "new:new-1-c8": a196,
  "new:new-1-c9": a197,
  "new:new-1-c10": a198,
  "new:new-1-c11": a199,
  "new:new-1-c12": a200,
  "new:new-1-c13": a201,
  "new:new-1-c14": a202,
  "new:new-1-c15": a203,
  "new:new-1-c16": a204,
  "new:new-1-c17": a205,
  "new:new-2-c1": a206,
  "new:new-2-c2": a207,
  "new:new-2-c3": a208,
  "new:new-2-c4": a209,
  "new:new-2-c5": a210,
  "new:new-2-c6": a211,
  "new:new-2-c7": a212,
  "new:new-2-c8": a213,
  "new:new-2-c9": a214,
  "new:new-2-c10": a215,
  "new:new-2-c11": a216,
  "new:new-2-c12": a217,
  "new:new-2-c13": a218,
  "new:new-2-c14": a219,
  "new:new-2-c15": a220,
  "new:new-2-c16": a221,
  "new:new-2-c17": a222,
  "new:new-3-c1": a223,
  "new:new-3-c2": a224,
  "new:new-3-c3": a225,
  "new:new-3-c4": a226,
  "new:new-3-c5": a227,
  "new:new-3-c6": a228,
  "new:new-3-c7": a229,
  "new:new-3-c8": a230,
  "new:new-3-c9": a231,
  "new:new-3-c10": a232,
  "new:new-3-c11": a233,
  "new:new-3-c12": a234,
  "new:new-3-c13": a235,
  "new:new-3-c14": a236,
  "new:new-3-c15": a237,
  "new:new-3-c16": a238,
  "new:new-3-c17": a239,
  "new:new-4-c1": a240,
  "new:new-4-c2": a241,
  "new:new-4-c3": a242,
  "new:new-4-c4": a243,
  "new:new-4-c5": a244,
  "new:new-4-c6": a245,
  "new:new-4-c7": a246,
  "new:new-4-c8": a247,
  "new:new-4-c9": a248,
  "new:new-4-c10": a249,
  "new:new-4-c11": a250,
  "new:new-4-c12": a251,
  "new:new-4-c13": a252,
  "new:new-4-c14": a253,
  "new:new-4-c15": a254,
  "new:new-4-c16": a255,
  "new:new-4-c17": a256,
  "new:new-5-c1": a257,
  "new:new-5-c2": a258,
  "new:new-5-c3": a259,
  "new:new-5-c4": a260,
  "new:new-5-c5": a261,
  "new:new-5-c6": a262,
  "new:new-5-c7": a263,
  "new:new-5-c8": a264,
  "new:new-5-c9": a265,
  "new:new-5-c10": a266,
  "new:new-5-c11": a267,
  "new:new-5-c12": a268,
  "new:new-5-c13": a269,
  "new:new-5-c14": a270,
  "new:new-5-c15": a271,
  "new:new-5-c16": a272,
  "new:new-5-c17": a273,
  "new:new-6-c1": a274,
  "new:new-6-c2": a275,
  "new:new-6-c3": a276,
  "new:new-6-c4": a277,
  "new:new-6-c5": a278,
  "new:new-6-c6": a279,
  "new:new-6-c7": a280,
  "new:new-6-c8": a281,
  "new:new-6-c9": a282,
  "new:new-6-c10": a283,
  "new:new-6-c11": a284,
  "new:new-6-c12": a285,
  "new:new-6-c13": a286,
  "new:new-6-c14": a287,
  "new:new-6-c15": a288,
  "new:new-6-c16": a289,
  "new:new-6-c17": a290,
  "new:new-7-c1": a291,
  "new:new-7-c2": a292,
  "new:new-7-c3": a293,
  "new:new-7-c4": a294,
  "new:new-7-c5": a295,
  "new:new-7-c6": a296,
  "new:new-7-c7": a297,
  "new:new-7-c8": a298,
  "new:new-7-c9": a299,
  "new:new-7-c10": a300,
  "new:new-7-c11": a301,
  "new:new-7-c12": a302,
  "new:new-7-c13": a303,
  "new:new-7-c14": a304,
  "new:new-7-c15": a305,
  "new:new-7-c16": a306,
  "new:new-7-c17": a307,
  "new:new-8-c1": a308,
  "new:new-8-c2": a309,
  "new:new-8-c3": a310,
  "new:new-8-c4": a311,
  "new:new-8-c5": a312,
  "new:new-8-c6": a313,
  "new:new-8-c7": a314,
  "new:new-8-c8": a315,
  "new:new-8-c9": a316,
  "new:new-8-c10": a317,
  "new:new-8-c11": a318,
  "new:new-8-c12": a319,
  "new:new-8-c13": a320,
  "new:new-8-c14": a321,
  "new:new-8-c15": a322,
  "new:new-8-c16": a323,
  "new:new-8-c17": a324,
};
export const SOUND_CHECK_URL: string = a144;
export const RECORDED_MISSION_TITLE = "IPv4 addressing & subnetting troubleshooting";

export const AUDIO_DURATIONS: Record<string, number> = {"mission": 74.0, "guide:g-network:0": 52.7, "guide:g-network:1": 51.5, "guide:g-network:2": 46.5, "guide:g-network:3": 43.2, "guide:g-network:4": 43.3, "guide:g-network:5": 40.1, "guide:g-subnet:0": 30.4, "guide:g-subnet:1": 53.1, "guide:g-subnet:2": 45.6, "guide:g-subnet:3": 44.7, "guide:g-subnet:4": 45.1, "guide:g-purview:0": 28.6, "guide:g-purview:1": 31.5, "guide:g-purview:2": 31.7, "guide:g-purview:3": 35.2, "guide:g-purview:4": 29.0, "guide:g-purview:5": 29.1, "guide:g-dspm:0": 27.4, "guide:g-dspm:1": 30.2, "guide:g-dspm:2": 27.9, "guide:g-dspm:3": 29.7, "guide:g-dspm:4": 31.0, "guide:g-aisec:0": 31.9, "guide:g-aisec:1": 34.2, "guide:g-aisec:2": 26.5, "guide:g-aisec:3": 26.0, "guide:g-aisec:4": 28.3, "guide:g-aisec:5": 28.5, "guide:g-entra:0": 27.4, "guide:g-entra:1": 26.4, "guide:g-entra:2": 28.6, "guide:g-entra:3": 29.2, "guide:g-entra:4": 27.7, "guide:g-entra:5": 25.0, "guide:g-zerotrust:0": 26.1, "guide:g-zerotrust:1": 28.5, "guide:g-zerotrust:2": 22.3, "guide:g-zerotrust:3": 25.0, "guide:g-zerotrust:4": 28.5, "guide:g-kql:0": 23.2, "guide:g-kql:1": 24.1, "guide:g-kql:2": 24.5, "guide:g-kql:3": 21.7, "guide:g-kql:4": 23.6, "guide:g-grc:0": 31.7, "guide:g-grc:1": 32.9, "guide:g-grc:2": 34.8, "guide:g-grc:3": 29.5, "guide:g-grc:4": 23.1, "overview:o-ccna-topics": 45.2, "overview:o-ccna-v2": 38.5, "overview:o-sc401": 39.2, "overview:o-dspm": 37.3, "overview:o-secai": 37.3, "overview:o-sc300": 34.6, "overview:o-sc100": 39.2, "overview:o-nist207": 42.9, "overview:o-cissp-outline": 33.5, "overview:o-atlas": 39.2, "overview:b-ccna-guide": 43.0, "overview:b-cissp-guide": 38.8, "overview:c-nist-csf": 37.5, "overview:c-nist-airmf": 40.3, "overview:c-owasp-llm": 36.5, "overview:c-mas-trm": 39.8, "overview:c-pdpa": 41.1, "overview:c-sc500": 39.2, "overview:c-ccsp": 34.7, "overview:c-insider": 33.8, "overview:c-endpoint-dlp": 38.7, "overview:c-sentinel": 31.1, "overview:c-attack": 32.1, "overview:c-ztmm": 33.8, "overview:c-crypto": 34.5, "overview:c-cloud-data": 34.9, "overview:c-agent-id": 36.0, "guide:c-portfolio:0": 23.4, "guide:c-portfolio:1": 25.3, "guide:c-portfolio:2": 24.1, "guide:c-portfolio:3": 24.1, "step:ccna-1": 16.2, "step:ccna-2": 11.7, "step:ccna-3": 12.1, "step:ccna-4": 11.8, "step:ccna-5": 13.9, "step:ccna-6": 10.2, "step:ccna-7": 12.7, "step:ccna-8": 10.0, "step:sc401-1": 14.3, "step:sc401-2": 11.7, "step:sc401-3": 14.0, "step:sc401-4": 9.9, "step:sc401-5": 11.1, "step:sc401-6": 15.2, "step:sc401-7": 10.7, "step:secai-1": 11.8, "step:secai-2": 13.9, "step:secai-3": 13.2, "step:secai-4": 13.0, "step:secai-5": 9.6, "step:secai-6": 13.8, "step:secai-7": 9.3, "step:sc300-1": 11.7, "step:sc300-2": 13.9, "step:sc300-3": 10.8, "step:sc300-4": 11.0, "step:sc300-5": 10.5, "step:sc300-6": 10.0, "step:cissp-1": 12.9, "step:cissp-2": 8.7, "step:cissp-3": 9.6, "step:cissp-4": 9.3, "step:cissp-5": 9.1, "step:cissp-6": 13.4, "step:cissp-7": 11.6, "step:sc500-1": 10.3, "step:sc500-2": 9.9, "step:sc500-3": 9.6, "step:sc500-4": 9.5, "step:sc500-5": 10.9, "step:sc500-6": 8.8, "step:sc100-1": 11.2, "step:sc100-2": 10.0, "step:sc100-3": 9.9, "step:sc100-4": 10.1, "step:sc100-5": 9.6, "step:ccsp-1": 10.9, "step:ccsp-2": 9.7, "step:ccsp-3": 11.0, "step:ccsp-4": 8.5, "step:ccsp-5": 10.6, "step:prin-1": 8.7, "step:prin-2": 11.9, "step:prin-3": 12.1, "step:prin-4": 9.9, "report:r1": 35.9, "report:r2": 32.5, "report:r3": 30.3, "report:r4": 29.8, "report:r5": 30.8, "report:r6": 33.3, "report:r7": 30.2, "report:r8": 30.3, "new:new-0-1": 150.4, "new:new-0-2": 143.7, "new:new-0-3": 130.8, "new:new-1-1": 151.3, "new:new-1-2": 145.8, "new:new-1-3": 147.3, "new:new-2-1": 131.0, "new:new-2-2": 138.4, "new:new-2-3": 134.3, "new:new-3-1": 141.4, "new:new-3-2": 140.8, "new:new-3-3": 132.8, "new:new-4-1": 133.3, "new:new-4-2": 146.3, "new:new-4-3": 134.6, "new:new-5-1": 132.8, "new:new-5-2": 138.3, "new:new-5-3": 118.1, "new:new-6-1": 132.5, "new:new-6-2": 149.7, "new:new-6-3": 142.9, "new:new-7-1": 137.0, "new:new-7-2": 144.4, "new:new-7-3": 140.0, "new:new-8-1": 146.2, "new:new-8-2": 160.3, "new:new-8-3": 139.0, "new:new-0-c1": 203.1, "new:new-0-c2": 208.1, "new:new-0-c3": 207.9, "new:new-0-c4": 195.4, "new:new-0-c5": 195.3, "new:new-0-c6": 183.1, "new:new-0-c7": 192.7, "new:new-0-c8": 186.6, "new:new-0-c9": 197.4, "new:new-0-c10": 185.8, "new:new-0-c11": 174.0, "new:new-0-c12": 178.0, "new:new-0-c13": 164.3, "new:new-0-c14": 176.0, "new:new-0-c15": 185.5, "new:new-0-c16": 194.7, "new:new-0-c17": 189.4, "new:new-1-c1": 183.3, "new:new-1-c2": 175.4, "new:new-1-c3": 186.9, "new:new-1-c4": 191.7, "new:new-1-c5": 193.6, "new:new-1-c6": 187.6, "new:new-1-c7": 194.8, "new:new-1-c8": 186.1, "new:new-1-c9": 194.9, "new:new-1-c10": 171.7, "new:new-1-c11": 176.4, "new:new-1-c12": 169.3, "new:new-1-c13": 180.4, "new:new-1-c14": 169.2, "new:new-1-c15": 168.1, "new:new-1-c16": 181.6, "new:new-1-c17": 185.9, "new:new-2-c1": 188.9, "new:new-2-c2": 190.8, "new:new-2-c3": 191.5, "new:new-2-c4": 194.1, "new:new-2-c5": 199.7, "new:new-2-c6": 195.9, "new:new-2-c7": 184.2, "new:new-2-c8": 198.6, "new:new-2-c9": 194.2, "new:new-2-c10": 184.1, "new:new-2-c11": 191.1, "new:new-2-c12": 195.9, "new:new-2-c13": 188.7, "new:new-2-c14": 167.3, "new:new-2-c15": 173.3, "new:new-2-c16": 161.5, "new:new-2-c17": 181.1, "new:new-3-c1": 205.9, "new:new-3-c2": 219.4, "new:new-3-c3": 202.8, "new:new-3-c4": 189.6, "new:new-3-c5": 184.3, "new:new-3-c6": 194.3, "new:new-3-c7": 179.3, "new:new-3-c8": 185.0, "new:new-3-c9": 193.8, "new:new-3-c10": 194.3, "new:new-3-c11": 193.2, "new:new-3-c12": 180.6, "new:new-3-c13": 187.1, "new:new-3-c14": 192.1, "new:new-3-c15": 188.8, "new:new-3-c16": 166.9, "new:new-3-c17": 159.5, "new:new-4-c1": 204.7, "new:new-4-c2": 195.2, "new:new-4-c3": 202.5, "new:new-4-c4": 203.9, "new:new-4-c5": 190.4, "new:new-4-c6": 198.5, "new:new-4-c7": 189.9, "new:new-4-c8": 201.5, "new:new-4-c9": 208.9, "new:new-4-c10": 196.7, "new:new-4-c11": 189.7, "new:new-4-c12": 182.9, "new:new-4-c13": 185.5, "new:new-4-c14": 172.4, "new:new-4-c15": 167.8, "new:new-4-c16": 169.6, "new:new-4-c17": 170.9, "new:new-5-c1": 215.3, "new:new-5-c2": 199.9, "new:new-5-c3": 193.3, "new:new-5-c4": 198.3, "new:new-5-c5": 196.0, "new:new-5-c6": 200.4, "new:new-5-c7": 194.4, "new:new-5-c8": 185.5, "new:new-5-c9": 186.3, "new:new-5-c10": 200.0, "new:new-5-c11": 186.3, "new:new-5-c12": 187.8, "new:new-5-c13": 180.3, "new:new-5-c14": 207.9, "new:new-5-c15": 223.4, "new:new-5-c16": 190.3, "new:new-5-c17": 176.9, "new:new-6-c1": 207.9, "new:new-6-c2": 228.1, "new:new-6-c3": 202.5, "new:new-6-c4": 216.0, "new:new-6-c5": 203.8, "new:new-6-c6": 206.5, "new:new-6-c7": 223.3, "new:new-6-c8": 191.9, "new:new-6-c9": 187.0, "new:new-6-c10": 188.0, "new:new-6-c11": 182.9, "new:new-6-c12": 190.1, "new:new-6-c13": 192.1, "new:new-6-c14": 198.9, "new:new-6-c15": 199.9, "new:new-6-c16": 191.5, "new:new-6-c17": 177.5, "new:new-7-c1": 206.9, "new:new-7-c2": 210.2, "new:new-7-c3": 204.1, "new:new-7-c4": 198.7, "new:new-7-c5": 202.7, "new:new-7-c6": 214.3, "new:new-7-c7": 200.3, "new:new-7-c8": 203.5, "new:new-7-c9": 194.4, "new:new-7-c10": 188.2, "new:new-7-c11": 203.1, "new:new-7-c12": 186.2, "new:new-7-c13": 172.3, "new:new-7-c14": 185.3, "new:new-7-c15": 202.2, "new:new-7-c16": 189.4, "new:new-7-c17": 170.2, "new:new-8-c1": 200.9, "new:new-8-c2": 209.6, "new:new-8-c3": 208.5, "new:new-8-c4": 222.1, "new:new-8-c5": 204.1, "new:new-8-c6": 205.8, "new:new-8-c7": 220.3, "new:new-8-c8": 201.1, "new:new-8-c9": 198.8, "new:new-8-c10": 187.3, "new:new-8-c11": 181.5, "new:new-8-c12": 177.6, "new:new-8-c13": 174.5, "new:new-8-c14": 184.6, "new:new-8-c15": 185.8, "new:new-8-c16": 188.5, "new:new-8-c17": 201.8};
