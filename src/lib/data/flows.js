export const topics = {
  "penyadapan": {
    "num": "01",
    "title": {
      "id": "Penyadapan",
      "en": "Surveillance"
    },
    "subtitle": {
      "id": "Membedah tahapan pengawasan fiktif",
      "en": "Dissecting fictional surveillance stages"
    },
    "steps": [
      {
        "num": "01",
        "slug": "menandai-target",
        "sceneMode": "target",
        "title": {
          "id": "Menandai Target",
          "en": "Marking a Target"
        },
        "narrative": {
          "id": "Dalam simulasi, target ditandai dari kategori publik fiktif, bukan data pribadi nyata. Tahap ini menunjukkan bagaimana label bisa terbentuk sebelum ada bukti. Label yang salah dapat mengubah cara orang diperlakukan.",
          "en": "In the simulation, a target is marked from fictional public categories, never real personal data. This stage shows how a label can form before evidence exists. A wrong label can change how a person is treated."
        },
        "tools": [
          {
            "name": {
              "id": "Peta kategori",
              "en": "Category map"
            },
            "how": {
              "id": "Memilih kelompok fiktif berdasarkan peran, bukan identitas.",
              "en": "Picks fictional groups by role, not identity."
            }
          },
          {
            "name": {
              "id": "Penanda simpul",
              "en": "Node marker"
            },
            "how": {
              "id": "Menandai simpul pada peta sebagai fokus perhatian.",
              "en": "Marks a map node as a point of attention."
            }
          },
          {
            "name": {
              "id": "Filter risiko",
              "en": "Risk filter"
            },
            "how": {
              "id": "Membandingkan kategori dengan aturan fiktif yang dibuat seolah objektif.",
              "en": "Compares categories with invented rules that appear objective."
            }
          }
        ],
        "impact": [
          {
            "id": "Orang merasa diawasi hanya karena kategori tertentu.",
            "en": "People feel watched because of a category."
          },
          {
            "id": "Stigma melekat sebelum penjelasan diberikan.",
            "en": "Stigma sticks before explanation."
          }
        ],
        "mitigation": [
          {
            "id": "Pahami bahwa kategori bukan identitas.",
            "en": "Understand that a category is not an identity."
          },
          {
            "id": "Minta transparansi aturan yang dipakai.",
            "en": "Ask for transparency about the rules used."
          }
        ]
      },
      {
        "num": "02",
        "slug": "alat",
        "sceneMode": "tools",
        "title": {
          "id": "Alat dan Cara Kerja",
          "en": "Tools and How They Work"
        },
        "narrative": {
          "id": "Simulasi ini hanya menjelaskan kategori alat secara konseptual. Tidak ada cara membuat, membeli, atau menjalankan alat penyadapan. Fokusnya adalah jenis data yang dikumpulkan dan batasnya.",
          "en": "This simulation explains tool categories conceptually. It does not teach how to build, buy, or run interception tools. The focus is the type of data collected and its limits."
        },
        "tools": [
          {
            "name": {
              "id": "Pencatat metadata",
              "en": "Metadata logger"
            },
            "how": {
              "id": "Mencatat waktu, simpul, dan jenis sinyal tanpa membaca isi pesan.",
              "en": "Records time, node, and signal type without reading message content."
            }
          },
          {
            "name": {
              "id": "Pemeta pola",
              "en": "Pattern mapper"
            },
            "how": {
              "id": "Menggabungkan titik-titik menjadi rute perkiraan.",
              "en": "Combines points into an estimated route."
            }
          },
          {
            "name": {
              "id": "Penilai keyakinan",
              "en": "Confidence scorer"
            },
            "how": {
              "id": "Memberi skor yang bisa salah bila konteks hilang.",
              "en": "Assigns a score that can be wrong without context."
            }
          }
        ],
        "impact": [
          {
            "id": "Data tampak akurat padahal hanya perkiraan.",
            "en": "Data looks accurate when it is only an estimate."
          },
          {
            "id": "Skor keyakinan sering dibaca sebagai kepastian.",
            "en": "Confidence scores are often read as certainty."
          }
        ],
        "mitigation": [
          {
            "id": "Tanya apa yang tidak diketahui dari data.",
            "en": "Ask what the data does not know."
          },
          {
            "id": "Jangan samakan metadata dengan isi komunikasi.",
            "en": "Do not equate metadata with message content."
          }
        ]
      },
      {
        "num": "03",
        "slug": "animasi-penyadapan",
        "sceneMode": "tap",
        "title": {
          "id": "Animasi Simulasi",
          "en": "Surveillance Animation"
        },
        "narrative": {
          "id": "Perangkat fiktif mengirim sinyal ke simpul, lalu ke menara. Menara menggabungkan sinyal menjadi pola. Semua partikel bergerak sesuai skenario, bukan dari perangkat sungguhan.",
          "en": "Fictional devices send signals to a node, then to a tower. The tower combines signals into a pattern. Every particle follows the script, not a real device."
        },
        "tools": [
          {
            "name": {
              "id": "Jalur sinyal",
              "en": "Signal path"
            },
            "how": {
              "id": "Partikel bergerak dari perangkat ke menara.",
              "en": "Particles move from device to tower."
            }
          },
          {
            "name": {
              "id": "Gabung pola",
              "en": "Pattern merge"
            },
            "how": {
              "id": "Beberapa jalur bertemu di satu titik analisis.",
              "en": "Several paths meet at one analysis point."
            }
          },
          {
            "name": {
              "id": "Lapisan keyakinan",
              "en": "Confidence layer"
            },
            "how": {
              "id": "Warna berubah saat keyakinan naik atau turun.",
              "en": "Colour changes as confidence rises or falls."
            }
          }
        ],
        "impact": [
          {
            "id": "Penonton bisa mengira animasi adalah rekaman nyata.",
            "en": "Viewers may mistake the animation for real footage."
          },
          {
            "id": "Pola terlihat lebih meyakinkan dari kenyataannya.",
            "en": "The pattern looks more convincing than it is."
          }
        ],
        "mitigation": [
          {
            "id": "Baca label simulasi sebelum menonton.",
            "en": "Read the simulation label before watching."
          },
          {
            "id": "Ingat bahwa setiap partikel adalah data rekaan.",
            "en": "Remember every particle is invented data."
          }
        ]
      },
      {
        "num": "04",
        "slug": "dampak",
        "sceneMode": "impact",
        "title": {
          "id": "Dampak ke Korban",
          "en": "Impact on the Person"
        },
        "narrative": {
          "id": "Dampaknya bukan hanya data yang terkumpul. Orang bisa mengubah perilaku, takut bersuara, atau merasa tidak aman di rumah sendiri. Dalam simulasi, dampak ini ditulis sebagai pengalaman fiktif.",
          "en": "The impact is not only collected data. People may change behaviour, fear speaking, or feel unsafe at home. The simulation writes these as fictional experiences."
        },
        "tools": [
          {
            "name": {
              "id": "Catatan perilaku",
              "en": "Behaviour log"
            },
            "how": {
              "id": "Perubahan rutinitas fiktif setelah label muncul.",
              "en": "Fictional routine changes after a label appears."
            }
          },
          {
            "name": {
              "id": "Suara yang menyusut",
              "en": "Shrinking voice"
            },
            "how": {
              "id": "Topik yang dibicarakan jadi dihindari.",
              "en": "Previously discussed topics become avoided."
            }
          },
          {
            "name": {
              "id": "Beban psikologis",
              "en": "Psychological load"
            },
            "how": {
              "id": "Rasa diawasi mengubah cara orang memutuskan.",
              "en": "Feeling watched changes how decisions are made."
            }
          }
        ],
        "impact": [
          {
            "id": "Orang menyensor dirinya sendiri.",
            "en": "People self-censor."
          },
          {
            "id": "Kepercayaan ke sesama menurun.",
            "en": "Trust between people declines."
          }
        ],
        "mitigation": [
          {
            "id": "Bicarakan dampaknya secara terbuka.",
            "en": "Talk about the impact openly."
          },
          {
            "id": "Dokumentasikan pengalaman dengan aman.",
            "en": "Document experiences safely."
          }
        ]
      },
      {
        "num": "05",
        "slug": "cara-mengatasi",
        "sceneMode": "shield",
        "title": {
          "id": "Cara Mengatasinya",
          "en": "How to Respond"
        },
        "narrative": {
          "id": "Tahap penutup memberi langkah perlindungan yang bisa dilakukan tanpa alat khusus. Fokusnya pada kebiasaan dan hak, bukan pada teknik menghindari pengawasan sungguhan.",
          "en": "The closing stage gives protection habits anyone can use. It focuses on practice and rights, not on techniques for evading real surveillance."
        },
        "tools": [
          {
            "name": {
              "id": "Kebiasaan aman",
              "en": "Safe habits"
            },
            "how": {
              "id": "Perbarui perangkat, gunakan 2FA, dan periksa izin aplikasi.",
              "en": "Update devices, use 2FA, and review app permissions."
            }
          },
          {
            "name": {
              "id": "Literasi data",
              "en": "Data literacy"
            },
            "how": {
              "id": "Pahami bahwa data tidak pernah sepenuhnya lengkap.",
              "en": "Understand that data is never fully complete."
            }
          },
          {
            "name": {
              "id": "Dukungan kolektif",
              "en": "Collective support"
            },
            "how": {
              "id": "Arsip publik dan solidaritas membantu suara tetap ada.",
              "en": "Public archives and solidarity keep voices present."
            }
          }
        ],
        "impact": [
          {
            "id": "Rasa takut berubah menjadi langkah nyata.",
            "en": "Fear turns into practical steps."
          },
          {
            "id": "Orang merasa punya pilihan kembali.",
            "en": "People feel they have choices again."
          }
        ],
        "mitigation": [
          {
            "id": "Mulai dari satu kebiasaan kecil.",
            "en": "Start with one small habit."
          },
          {
            "id": "Bagikan pengetahuan, bukan data privat.",
            "en": "Share knowledge, not private data."
          }
        ]
      }
    ]
  },
  "pengalihan": {
    "num": "02",
    "title": {
      "id": "Pengalihan Isu",
      "en": "Issue Diversion"
    },
    "subtitle": {
      "id": "Saat topik utama digeser",
      "en": "When the main topic is moved aside"
    },
    "steps": [
      {
        "num": "01",
        "slug": "menandai-isu",
        "sceneMode": "target",
        "title": {
          "id": "Menandai Isu",
          "en": "Marking an Issue"
        },
        "narrative": {
          "id": "Topik fiktif dipilih karena dianggap mengganggu narasi. Simulasi ini tidak menyebut isu nyata. Yang ditampilkan adalah cara perhatian publik bisa diberi label baru.",
          "en": "A fictional topic is chosen because it disrupts a narrative. No real issue is named. The simulation shows how public attention can receive a new label."
        },
        "tools": [
          {
            "name": {
              "id": "Pemantau topik",
              "en": "Topic monitor"
            },
            "how": {
              "id": "Mencatat kata kunci fiktif yang terus muncul.",
              "en": "Tracks recurring fictional keywords."
            }
          },
          {
            "name": {
              "id": "Penilaian sensitivitas",
              "en": "Sensitivity score"
            },
            "how": {
              "id": "Menandai topik yang dianggap terlalu tajam.",
              "en": "Marks topics seen as too sharp."
            }
          },
          {
            "name": {
              "id": "Pilih pengganti",
              "en": "Pick a substitute"
            },
            "how": {
              "id": "Mencari sudut lain yang lebih aman dibicarakan.",
              "en": "Looks for a safer angle to discuss."
            }
          }
        ],
        "impact": [
          {
            "id": "Isu utama kehilangan ruang.",
            "en": "The main issue loses space."
          },
          {
            "id": "Publik bingung tentang apa yang dibahas.",
            "en": "The public becomes confused about the topic."
          }
        ],
        "mitigation": [
          {
            "id": "Tanya apa yang hilang dari pembahasan.",
            "en": "Ask what disappeared from the discussion."
          },
          {
            "id": "Kembali ke fakta awal.",
            "en": "Return to the original facts."
          }
        ]
      },
      {
        "num": "02",
        "slug": "alat",
        "sceneMode": "tools",
        "title": {
          "id": "Alat dan Cara Kerja",
          "en": "Tools and How They Work"
        },
        "narrative": {
          "id": "Alat dalam simulasi bekerja dengan mengganti kata kunci, mengubah urutan informasi, dan mengulang versi yang paling tenang. Ini bukan panduan, hanya gambaran konsep.",
          "en": "Simulation tools swap keywords, reorder information, and repeat the calmest version. This is not a guide, only a concept map."
        },
        "tools": [
          {
            "name": {
              "id": "Pengganti kata",
              "en": "Keyword swapper"
            },
            "how": {
              "id": "Mengganti istilah utama dengan istilah lebih netral.",
              "en": "Replaces a main term with a neutral one."
            }
          },
          {
            "name": {
              "id": "Penyusun ulang",
              "en": "Reordering desk"
            },
            "how": {
              "id": "Meletakkan detail kecil di awal agar isu besar terasa kecil.",
              "en": "Puts small details first so the big issue feels small."
            }
          },
          {
            "name": {
              "id": "Pengulang versi",
              "en": "Version repeater"
            },
            "how": {
              "id": "Mengulang versi pilihan sampai terasa normal.",
              "en": "Repeats the chosen version until it feels normal."
            }
          }
        ],
        "impact": [
          {
            "id": "Bahasa dibuat terasa lebih tenang.",
            "en": "Language is made to feel calmer."
          },
          {
            "id": "Konteks asli semakin jauh.",
            "en": "Original context drifts away."
          }
        ],
        "mitigation": [
          {
            "id": "Bandingkan beberapa sumber.",
            "en": "Compare several sources."
          },
          {
            "id": "Perhatikan kata yang diganti.",
            "en": "Notice swapped words."
          }
        ]
      },
      {
        "num": "03",
        "slug": "animasi",
        "sceneMode": "tap",
        "title": {
          "id": "Animasi Pengalihan",
          "en": "Diversion Animation"
        },
        "narrative": {
          "id": "Gelombang topik awal bergeser ke kanan, lalu dibelah menjadi versi kecil. Animasi ini menunjukkan pergeseran fokus, bukan proses otomatis nyata.",
          "en": "The initial topic wave moves right, then splits into smaller versions. The animation shows a shift in focus, not a real automated process."
        },
        "tools": [
          {
            "name": {
              "id": "Gelombang isu",
              "en": "Issue wave"
            },
            "how": {
              "id": "Garis merah mewakili perhatian publik fiktif.",
              "en": "A red line represents fictional public attention."
            }
          },
          {
            "name": {
              "id": "Pemisahan",
              "en": "Split"
            },
            "how": {
              "id": "Topik dibelah menjadi beberapa fragmen kecil.",
              "en": "The topic splits into several small fragments."
            }
          },
          {
            "name": {
              "id": "Pengulangan",
              "en": "Repetition"
            },
            "how": {
              "id": "Fragmen kecil muncul berulang.",
              "en": "Small fragments appear repeatedly."
            }
          }
        ],
        "impact": [
          {
            "id": "Penonton mengira isu kecil lebih penting.",
            "en": "Viewers think the small issue matters more."
          },
          {
            "id": "Fokus publik terpecah.",
            "en": "Public focus fragments."
          }
        ],
        "mitigation": [
          {
            "id": "Lihat dari mana gelombang berawal.",
            "en": "See where the wave began."
          },
          {
            "id": "Tanyakan siapa yang untung dari pergeseran ini.",
            "en": "Ask who benefits from the shift."
          }
        ]
      },
      {
        "num": "04",
        "slug": "dampak",
        "sceneMode": "impact",
        "title": {
          "id": "Dampak ke Publik",
          "en": "Impact on the Public"
        },
        "narrative": {
          "id": "Publik bisa membicarakan detail kecil sambil lupa akar masalah. Simulasi ini menampilkan kebingungan sebagai dampak, bukan tuduhan kepada orang tertentu.",
          "en": "The public may discuss small details while forgetting the root issue. The simulation shows confusion as an impact, not an accusation against anyone."
        },
        "tools": [
          {
            "name": {
              "id": "Lelah informasi",
              "en": "Information fatigue"
            },
            "how": {
              "id": "Terlalu banyak versi membuat orang berhenti mencari.",
              "en": "Too many versions make people stop looking."
            }
          },
          {
            "name": {
              "id": "Salah fokus",
              "en": "Wrong focus"
            },
            "how": {
              "id": "Perhatian tertahan pada detail yang mudah dibahas.",
              "en": "Attention stays on easy details."
            }
          },
          {
            "name": {
              "id": "Kurang percaya",
              "en": "Lower trust"
            },
            "how": {
              "id": "Orang tidak tahu versi mana yang dibaca.",
              "en": "People no longer know which version they read."
            }
          }
        ],
        "impact": [
          {
            "id": "Akibat tidak dibicarakan.",
            "en": "Root causes go undiscussed."
          },
          {
            "id": "Diskusi publik jadi dangkal.",
            "en": "Public discussion becomes shallow."
          }
        ],
        "mitigation": [
          {
            "id": "Rangkum kembali isu awal.",
            "en": "Restate the original issue."
          },
          {
            "id": "Pisahkan fakta, opini, dan framing.",
            "en": "Separate fact, opinion, and framing."
          }
        ]
      },
      {
        "num": "05",
        "slug": "cara-mengatasi",
        "sceneMode": "shield",
        "title": {
          "id": "Cara Mengatasinya",
          "en": "How to Respond"
        },
        "narrative": {
          "id": "Arah akhirnya adalah membaca ulang alur informasi. Simulasi mengajarkan cara bertanya, bukan cara menyerang pihak tertentu.",
          "en": "The final direction is to reread the information flow. The simulation teaches questions, not attacks on a particular party."
        },
        "tools": [
          {
            "name": {
              "id": "Tiga pertanyaan",
              "en": "Three questions"
            },
            "how": {
              "id": "Apa yang berubah, siapa yang diuntungkan, apa yang hilang.",
              "en": "What changed, who benefits, what disappeared."
            }
          },
          {
            "name": {
              "id": "Lacak waktu",
              "en": "Trace time"
            },
            "how": {
              "id": "Bandingkan versi awal dan versi akhir.",
              "en": "Compare the first and final versions."
            }
          },
          {
            "name": {
              "id": "Arsip bersama",
              "en": "Shared archive"
            },
            "how": {
              "id": "Simpan ringkasan publik agar tidak mudah bergeser.",
              "en": "Keep public summaries so the topic does not drift."
            }
          }
        ],
        "impact": [
          {
            "id": "Publik mendapat pegangan lagi.",
            "en": "The public regains a reference point."
          },
          {
            "id": "Diskusi menjadi lebih jernih.",
            "en": "Discussion becomes clearer."
          }
        ],
        "mitigation": [
          {
            "id": "Simpan tautan sumber.",
            "en": "Keep source links."
          },
          {
            "id": "Baca ulang sebelum membagikan.",
            "en": "Reread before sharing."
          }
        ]
      }
    ]
  },
  "opini": {
    "num": "03",
    "title": {
      "id": "Penggiringan Opini",
      "en": "Opinion Steering"
    },
    "subtitle": {
      "id": "Saat suara terasa bukan suara lagi",
      "en": "When a voice stops sounding like a voice"
    },
    "steps": [
      {
        "num": "01",
        "slug": "menandai-suasana",
        "sceneMode": "target",
        "title": {
          "id": "Menandai Suasana",
          "en": "Marking the Mood"
        },
        "narrative": {
          "id": "Simulasi memilih suasana publik fiktif yang ingin diubah. Fokusnya pada arah narasi, bukan pada orang nyata. Penandaan membantu melihat bagaimana opini bisa dipetakan.",
          "en": "The simulation picks a fictional public mood to change. The focus is narrative direction, not real people. Marking helps us see how opinion can be mapped."
        },
        "tools": [
          {
            "name": {
              "id": "Peta sentimen",
              "en": "Sentiment map"
            },
            "how": {
              "id": "Membaca kata kunci fiktif sebagai indikator suasana.",
              "en": "Reads fictional keywords as mood indicators."
            }
          },
          {
            "name": {
              "id": "Pilih arah",
              "en": "Choose direction"
            },
            "how": {
              "id": "Menentukan apakah narasi dibawa ke tenang, marah, atau takut.",
              "en": "Decides whether the narrative moves to calm, anger, or fear."
            }
          },
          {
            "name": {
              "id": "Ambang perhatian",
              "en": "Attention threshold"
            },
            "how": {
              "id": "Menandai topik yang mulai ramai.",
              "en": "Marks topics that start to get loud."
            }
          }
        ],
        "impact": [
          {
            "id": "Opini tampak seperti suara banyak orang.",
            "en": "Opinion looks like many people speaking."
          },
          {
            "id": "Suara minoritas bisa tenggelam.",
            "en": "Minority voices can sink."
          }
        ],
        "mitigation": [
          {
            "id": "Pertanyakan siapa yang berbicara.",
            "en": "Question who is speaking."
          },
          {
            "id": "Lihat variasi suara, bukan satu gelombang.",
            "en": "Look for variety, not one wave."
          }
        ]
      },
      {
        "num": "02",
        "slug": "alat",
        "sceneMode": "tools",
        "title": {
          "id": "Alat dan Cara Kerja",
          "en": "Tools and How They Work"
        },
        "narrative": {
          "id": "Alat opini bekerja lewat repetisi, pilihan kata, dan penempatan narasi. Semua dijelaskan secara konseptual agar pembaca mengenali pola, bukan menirunya.",
          "en": "Opinion tools work through repetition, word choice, and narrative placement. All explained conceptually so readers recognise patterns, not copy them."
        },
        "tools": [
          {
            "name": {
              "id": "Pengulang pesan",
              "en": "Message repeater"
            },
            "how": {
              "id": "Mengulang kalimat fiktif sampai terasa akrab.",
              "en": "Repeats a fictional line until it feels familiar."
            }
          },
          {
            "name": {
              "id": "Pemilih kata",
              "en": "Word selector"
            },
            "how": {
              "id": "Menguji kata mana yang memicu respons lebih kuat.",
              "en": "Tests which words trigger a stronger response."
            }
          },
          {
            "name": {
              "id": "Penempatan narasi",
              "en": "Narrative placement"
            },
            "how": {
              "id": "Meletakkan versi pilihan di ruang paling terlihat.",
              "en": "Places the chosen version in the most visible space."
            }
          }
        ],
        "impact": [
          {
            "id": "Repetisi terasa seperti kesepakatan.",
            "en": "Repetition feels like agreement."
          },
          {
            "id": "Kata emosional menggantikan argumen.",
            "en": "Emotional words replace argument."
          }
        ],
        "mitigation": [
          {
            "id": "Kenali pola pengulangan.",
            "en": "Recognise repetition patterns."
          },
          {
            "id": "Cari argumen di balik kata emosional.",
            "en": "Look for argument behind emotional words."
          }
        ]
      },
      {
        "num": "03",
        "slug": "animasi",
        "sceneMode": "tap",
        "title": {
          "id": "Animasi Gelombang",
          "en": "Wave Animation"
        },
        "narrative": {
          "id": "Gelombang merah naik mengikuti pengulangan kata. Tinggi gelombang adalah data fiktif. Animasi ini menggambarkan arah, bukan hasil survei sungguhan.",
          "en": "The red wave rises as words repeat. Wave height is fictional data. The animation shows direction, not a real survey result."
        },
        "tools": [
          {
            "name": {
              "id": "Gelombang merah",
              "en": "Red wave"
            },
            "how": {
              "id": "Naik saat kata kunci diulang.",
              "en": "Rises when a keyword repeats."
            }
          },
          {
            "name": {
              "id": "Lapisan suara",
              "en": "Voice layers"
            },
            "how": {
              "id": "Beberapa lapisan mewakili suara berbeda.",
              "en": "Several layers represent different voices."
            }
          },
          {
            "name": {
              "id": "Puncak narasi",
              "en": "Narrative peak"
            },
            "how": {
              "id": "Titik tertinggi menandai dominasi versi pilihan.",
              "en": "The peak marks dominance of the chosen version."
            }
          }
        ],
        "impact": [
          {
            "id": "Gelombang terlihat seperti opini mayoritas.",
            "en": "The wave looks like majority opinion."
          },
          {
            "id": "Variasi suara jadi sulit dilihat.",
            "en": "Voice variation becomes hard to see."
          }
        ],
        "mitigation": [
          {
            "id": "Ingat bahwa tinggi gelombang adalah rekaan.",
            "en": "Remember the wave height is invented."
          },
          {
            "id": "Bandingkan dengan percakapan nyata.",
            "en": "Compare with real conversation."
          }
        ]
      },
      {
        "num": "04",
        "slug": "dampak",
        "sceneMode": "impact",
        "title": {
          "id": "Dampak ke Individu",
          "en": "Impact on the Individual"
        },
        "narrative": {
          "id": "Seseorang bisa merasa suaranya tidak didengar ketika narasi lain terus diulang. Simulasi membingkai dampak sebagai pengalaman fiktif, bukan vonis terhadap siapa pun.",
          "en": "A person may feel unheard when another narrative repeats endlessly. The simulation frames impact as fictional experience, not a verdict on anyone."
        },
        "tools": [
          {
            "name": {
              "id": "Keheningan",
              "en": "Silence"
            },
            "how": {
              "id": "Orang berhenti memberi pendapat karena lelah.",
              "en": "People stop offering opinions because they are tired."
            }
          },
          {
            "name": {
              "id": "Keraguan",
              "en": "Doubt"
            },
            "how": {
              "id": "Orang mulai meragukan pengamatannya sendiri.",
              "en": "People begin to doubt their own observations."
            }
          },
          {
            "name": {
              "id": "Jarak sosial",
              "en": "Social distance"
            },
            "how": {
              "id": "Perbedaan pendapat terasa lebih berbahaya.",
              "en": "Disagreement feels more dangerous."
            }
          }
        ],
        "impact": [
          {
            "id": "Orang menarik diri dari diskusi.",
            "en": "People withdraw from discussion."
          },
          {
            "id": "Opini minoritas semakin sunyi.",
            "en": "Minority opinions grow quieter."
          }
        ],
        "mitigation": [
          {
            "id": "Dengarkan sebelum membalas.",
            "en": "Listen before replying."
          },
          {
            "id": "Berikan ruang pada pengalaman berbeda.",
            "en": "Give room to different experiences."
          }
        ]
      },
      {
        "num": "05",
        "slug": "cara-mengatasi",
        "sceneMode": "shield",
        "title": {
          "id": "Cara Mengatasinya",
          "en": "How to Respond"
        },
        "narrative": {
          "id": "Langkah akhir menekankan kebiasaan membaca dan berdiskusi. Tidak ada tombol ajaib, hanya cara agar narasi tidak menguasai percakapan.",
          "en": "The final step stresses reading and discussion habits. There is no magic button, only ways to keep a narrative from owning the conversation."
        },
        "tools": [
          {
            "name": {
              "id": "Jeda sebelum percaya",
              "en": "Pause before believing"
            },
            "how": {
              "id": "Tunggu satu sumber lagi sebelum mengambil kesimpulan.",
              "en": "Wait for one more source before concluding."
            }
          },
          {
            "name": {
              "id": "Kalimat ulang",
              "en": "Restate"
            },
            "how": {
              "id": "Ulangikan argumen dengan bahasamu sendiri untuk menguji pemahaman.",
              "en": "Restate the argument in your own words to test understanding."
            }
          },
          {
            "name": {
              "id": "Ruang aman",
              "en": "Safe space"
            },
            "how": {
              "id": "Beri tempat bagi pendapat berbeda tanpa ejekan.",
              "en": "Give room to differing views without mockery."
            }
          }
        ],
        "impact": [
          {
            "id": "Diskusi menjadi lebih pelan dan jernih.",
            "en": "Discussion becomes slower and clearer."
          },
          {
            "id": "Orang merasa didengar kembali.",
            "en": "People feel heard again."
          }
        ],
        "mitigation": [
          {
            "id": "Tanya sumber, bukan hanya kata.",
            "en": "Ask about source, not only words."
          },
          {
            "id": "Jangan hukum orang yang berubah pikiran.",
            "en": "Do not punish people who change their mind."
          }
        ]
      }
    ]
  },
  "buzzer": {
    "num": "04",
    "title": {
      "id": "Gerakan Buzzer",
      "en": "Buzzer Movement"
    },
    "subtitle": {
      "id": "Saat ramai tidak selalu banyak orang",
      "en": "When noise is not the same as numbers"
    },
    "steps": [
      {
        "num": "01",
        "slug": "menandai-target",
        "sceneMode": "target",
        "title": {
          "id": "Menandai Target",
          "en": "Marking a Target"
        },
        "narrative": {
          "id": "Simulasi menandai topik fiktif yang ingin dibuat ramai. Tidak ada akun nyata yang dipantau. Ini hanya menggambarkan bagaimana target narasi dipilih.",
          "en": "The simulation marks a fictional topic to be made loud. No real account is monitored. It only shows how a narrative target is chosen."
        },
        "tools": [
          {
            "name": {
              "id": "Pilih topik",
              "en": "Pick topic"
            },
            "how": {
              "id": "Menentukan isu fiktif yang mendapat perhatian lebih.",
              "en": "Chooses a fictional issue to receive more attention."
            }
          },
          {
            "name": {
              "id": "Tagar fiktif",
              "en": "Fictional hashtag"
            },
            "how": {
              "id": "Menyiapkan label agar percakapan mudah dikenali.",
              "en": "Prepares a label so conversation is easy to spot."
            }
          },
          {
            "name": {
              "id": "Penentu ritme",
              "en": "Rhythm setter"
            },
            "how": {
              "id": "Menentukan kapan ramai dimulai dan kapan pelan.",
              "en": "Decides when noise starts and slows."
            }
          }
        ],
        "impact": [
          {
            "id": "Publik mengira ramai berarti banyak orang.",
            "en": "The public assumes noise means many people."
          },
          {
            "id": "Topik lain jadi tertutup.",
            "en": "Other topics get covered."
          }
        ],
        "mitigation": [
          {
            "id": "Lihat siapa yang benar-benar bicara.",
            "en": "Look at who is actually speaking."
          },
          {
            "id": "Jangan samakan tagar dengan dukungan.",
            "en": "Do not equate hashtags with support."
          }
        ]
      },
      {
        "num": "02",
        "slug": "alat",
        "sceneMode": "tools",
        "title": {
          "id": "Alat dan Cara Kerja",
          "en": "Tools and How They Work"
        },
        "narrative": {
          "id": "Alat buzzer dalam simulasi berupa kategori seperti akun tiruan, penjadwal, dan templat pesan. Penjelasannya konseptual dan tidak bisa dipakai membuat bot sungguhan.",
          "en": "Simulation buzzer tools are categories such as fake accounts, schedulers, and message templates. Explanations are conceptual and cannot be used to build real bots."
        },
        "tools": [
          {
            "name": {
              "id": "Akun tiruan fiktif",
              "en": "Fictional fake accounts"
            },
            "how": {
              "id": "Simbol untuk menunjukkan suara yang bukan orang nyata.",
              "en": "Symbols showing voices that are not real people."
            }
          },
          {
            "name": {
              "id": "Penjadwal fiktif",
              "en": "Fictional scheduler"
            },
            "how": {
              "id": "Mengatur waktu munculnya pesan dalam cerita simulasi.",
              "en": "Sets when messages appear in the story."
            }
          },
          {
            "name": {
              "id": "Templat pesan",
              "en": "Message template"
            },
            "how": {
              "id": "Membuat kalimat terlihat sama sehingga mudah dikenali.",
              "en": "Makes sentences look alike so they are easy to spot."
            }
          }
        ],
        "impact": [
          {
            "id": "Pola kalimat terlalu seragam.",
            "en": "Sentences become too uniform."
          },
          {
            "id": "Waktu muncul terlalu teratur.",
            "en": "Timing becomes too regular."
          }
        ],
        "mitigation": [
          {
            "id": "Perhatikan pola, bukan hanya isi.",
            "en": "Notice patterns, not just content."
          },
          {
            "id": "Curigai keseragaman berlebihan.",
            "en": "Be wary of excessive uniformity."
          }
        ]
      },
      {
        "num": "03",
        "slug": "animasi",
        "sceneMode": "tap",
        "title": {
          "id": "Animasi Ramai",
          "en": "Noise Animation"
        },
        "narrative": {
          "id": "Ikon kecil muncul bersamaan, lalu bergerak mengelilingi topik. Ini visualisasi ritme, bukan simulasi bot yang bisa dijalankan.",
          "en": "Small icons appear together, then move around the topic. This visualises rhythm, not a runnable bot simulation."
        },
        "tools": [
          {
            "name": {
              "id": "Muncul bersama",
              "en": "Appear together"
            },
            "how": {
              "id": "Ikon muncul pada waktu yang sama.",
              "en": "Icons appear at the same time."
            }
          },
          {
            "name": {
              "id": "Putaran tagar",
              "en": "Hashtag orbit"
            },
            "how": {
              "id": "Ikon mengelilingi topik fiktif.",
              "en": "Icons orbit the fictional topic."
            }
          },
          {
            "name": {
              "id": "Ritme naik",
              "en": "Rhythm rises"
            },
            "how": {
              "id": "Kecepatan bertambah saat narasi diulang.",
              "en": "Speed increases as the narrative repeats."
            }
          }
        ],
        "impact": [
          {
            "id": "Ramai terasa spontan padahal diatur.",
            "en": "Noise feels spontaneous when it is arranged."
          },
          {
            "id": "Topik lain tenggelam.",
            "en": "Other topics sink."
          }
        ],
        "mitigation": [
          {
            "id": "Pertanyakan siapa yang terus mengulang.",
            "en": "Ask who keeps repeating."
          },
          {
            "id": "Cari percakapan di luar tagar.",
            "en": "Look for conversation outside the hashtag."
          }
        ]
      },
      {
        "num": "04",
        "slug": "dampak",
        "sceneMode": "impact",
        "title": {
          "id": "Dampak ke Publik",
          "en": "Impact on the Public"
        },
        "narrative": {
          "id": "Banyak orang bisa merasa pendapatnya tidak penting ketika satu suara terus menguasai ruang. Simulasi menampilkan dampak sosial tanpa menarget akun nyata.",
          "en": "Many people may feel their opinion matters less when one voice keeps dominating. The simulation shows social impact without targeting real accounts."
        },
        "tools": [
          {
            "name": {
              "id": "Ilusi mayoritas",
              "en": "Majority illusion"
            },
            "how": {
              "id": "Ramai dibaca sebagai dukungan luas.",
              "en": "Noise is read as broad support."
            }
          },
          {
            "name": {
              "id": "Tekanan ikut",
              "en": "Pressure to join"
            },
            "how": {
              "id": "Orang takut berpendapat beda.",
              "en": "People fear differing opinions."
            }
          },
          {
            "name": {
              "id": "Lelah mengikuti",
              "en": "Follower fatigue"
            },
            "how": {
              "id": "Percakapan jadi melelahkan.",
              "en": "Conversation becomes exhausting."
            }
          }
        ],
        "impact": [
          {
            "id": "Diskusi sehat jadi lebih sulit.",
            "en": "Healthy discussion becomes harder."
          },
          {
            "id": "Kualitas argumen turun.",
            "en": "Argument quality drops."
          }
        ],
        "mitigation": [
          {
            "id": "Lihat jumlah akun unik, bukan jumlah kiriman.",
            "en": "Look at unique accounts, not post count."
          },
          {
            "id": "Jangan ikut hanya karena ramai.",
            "en": "Do not join only because it is loud."
          }
        ]
      },
      {
        "num": "05",
        "slug": "cara-mengatasi",
        "sceneMode": "shield",
        "title": {
          "id": "Cara Mengatasinya",
          "en": "How to Respond"
        },
        "narrative": {
          "id": "Tahap akhir membangun kebiasaan membaca pola. Tidak ada perburuan akun, hanya literasi dan ruang diskusi yang lebih sehat.",
          "en": "The final stage builds pattern-reading habits. There is no account hunting, only literacy and healthier discussion space."
        },
        "tools": [
          {
            "name": {
              "id": "Baca pola",
              "en": "Read the pattern"
            },
            "how": {
              "id": "Lihat waktu, kata, dan akun yang sama berulang.",
              "en": "Look at repeated time, words, and accounts."
            }
          },
          {
            "name": {
              "id": "Cari suara lain",
              "en": "Find other voices"
            },
            "how": {
              "id": "Perluas sumber sebelum menilai opini.",
              "en": "Widen sources before judging opinion."
            }
          },
          {
            "name": {
              "id": "Laporkan bijak",
              "en": "Report wisely"
            },
            "how": {
              "id": "Gunakan kanal resmi bila ada pelanggaran jelas.",
              "en": "Use official channels when there is a clear violation."
            }
          }
        ],
        "impact": [
          {
            "id": "Publik lebih tahan terhadap kebisingan.",
            "en": "The public becomes more resilient to noise."
          },
          {
            "id": "Diskusi kembali berisi argumen.",
            "en": "Discussion returns to argument."
          }
        ],
        "mitigation": [
          {
            "id": "Jangan sebarkan pola tanpa konteks.",
            "en": "Do not share a suspected pattern without context."
          },
          {
            "id": "Utamakan bukti, bukan sensasi.",
            "en": "Prioritise evidence over sensation."
          }
        ]
      }
    ]
  },
  "shadowban": {
    "num": "05",
    "title": {
      "id": "Shadow Ban",
      "en": "Shadow Ban"
    },
    "subtitle": {
      "id": "Saat konten terlihat hilang tanpa alasan jelas",
      "en": "When content seems to vanish without a clear reason"
    },
    "steps": [
      {
        "num": "01",
        "slug": "menandai-akun",
        "sceneMode": "target",
        "title": {
          "id": "Menandai Akun",
          "en": "Marking an Account"
        },
        "narrative": {
          "id": "Simulasi menandai akun fiktif yang kontennya akan mengalami penurunan jangkauan. Tidak ada akun nyata yang dimantau atau dinilai.",
          "en": "The simulation marks a fictional account whose reach will drop. No real account is monitored or judged."
        },
        "tools": [
          {
            "name": {
              "id": "Pilih akun fiktif",
              "en": "Pick fictional account"
            },
            "how": {
              "id": "Menentukan akun rekaan sebagai subjek cerita.",
              "en": "Chooses an invented account as the story subject."
            }
          },
          {
            "name": {
              "id": "Penilaian samar",
              "en": "Opaque score"
            },
            "how": {
              "id": "Memberi alasan umum seperti kualitas yang tidak dijelaskan.",
              "en": "Gives a vague reason such as unspecified quality."
            }
          },
          {
            "name": {
              "id": "Ambang visibilitas",
              "en": "Visibility threshold"
            },
            "how": {
              "id": "Menentukan kapan konten mulai sulit ditemukan.",
              "en": "Decides when content becomes hard to find."
            }
          }
        ],
        "impact": [
          {
            "id": "Pemilik akun bingung mengapa penonton turun.",
            "en": "The owner wonders why viewers drop."
          },
          {
            "id": "Percaya diri berkurang.",
            "en": "Confidence declines."
          }
        ],
        "mitigation": [
          {
            "id": "Pahami bahwa jangkauan bukan nilai diri.",
            "en": "Understand that reach is not self-worth."
          },
          {
            "id": "Cek penjelasan platform resmi.",
            "en": "Check the platform’s official explanation."
          }
        ]
      },
      {
        "num": "02",
        "slug": "alat",
        "sceneMode": "tools",
        "title": {
          "id": "Alat dan Cara Kerja",
          "en": "Tools and How They Work"
        },
        "narrative": {
          "id": "Simulasi menggambarkan filter visibilitas secara konseptual. Tidak ada kode, pengaturan, atau cara menggunakan sistem sungguhan.",
          "en": "This simulation describes visibility filters conceptually. There is no code, setting, or method for using a real system."
        },
        "tools": [
          {
            "name": {
              "id": "Filter visibilitas",
              "en": "Visibility filter"
            },
            "how": {
              "id": "Mengurangi kemunculan konten fiktif tanpa pemberitahuan.",
              "en": "Reduces appearance of fictional content without notice."
            }
          },
          {
            "name": {
              "id": "Peringkat konten",
              "en": "Content ranking"
            },
            "how": {
              "id": "Menempatkan konten lebih rendah dalam urutan rekaan.",
              "en": "Places content lower in an invented order."
            }
          },
          {
            "name": {
              "id": "Label kualitas",
              "en": "Quality label"
            },
            "how": {
              "id": "Memberi label umum yang tidak menjelaskan detail.",
              "en": "Gives a general label without detail."
            }
          }
        ],
        "impact": [
          {
            "id": "Konten terasa hilang perlahan.",
            "en": "Content feels slowly erased."
          },
          {
            "id": "Pemilik akun menyalahkan diri sendiri.",
            "en": "The owner blames themselves."
          }
        ],
        "mitigation": [
          {
            "id": "Bandingkan dengan akun lain dalam kondisi sama.",
            "en": "Compare with similar accounts."
          },
          {
            "id": "Simpan bukti penurunan bila perlu.",
            "en": "Keep evidence of the drop if needed."
          }
        ]
      },
      {
        "num": "03",
        "slug": "animasi",
        "sceneMode": "tap",
        "title": {
          "id": "Animasi Penurunan",
          "en": "Decline Animation"
        },
        "narrative": {
          "id": "Kotak kontak bergerak menjauh dari pusat. Animasi ini menggambarkan penurunan jangkauan sebagai pola, bukan sebagai alat nyata.",
          "en": "Content boxes move away from the centre. The animation shows declining reach as a pattern, not as a real tool."
        },
        "tools": [
          {
            "name": {
              "id": "Konten mengecil",
              "en": "Content shrinks"
            },
            "how": {
              "id": "Kotak menjadi lebih kecil saat jangkauan turun.",
              "en": "Boxes shrink as reach falls."
            }
          },
          {
            "name": {
              "id": "Menjauh dari pusat",
              "en": "Moves outward"
            },
            "how": {
              "id": "Konten keluar dari area paling terlihat.",
              "en": "Content leaves the most visible area."
            }
          },
          {
            "name": {
              "id": "Jalur kabur",
              "en": "Faded path"
            },
            "how": {
              "id": "Jalur ke penonton memudar.",
              "en": "The path to viewers fades."
            }
          }
        ],
        "impact": [
          {
            "id": "Penurunan terasa personal.",
            "en": "The decline feels personal."
          },
          {
            "id": "Orang berhenti berbagi.",
            "en": "People stop sharing."
          }
        ],
        "mitigation": [
          {
            "id": "Ingat bahwa ini visualisasi fiktif.",
            "en": "Remember this is a fictional visualisation."
          },
          {
            "id": "Jangan ambil keputusan besar dari satu hari penurunan.",
            "en": "Do not make big decisions from one day of decline."
          }
        ]
      },
      {
        "num": "04",
        "slug": "dampak",
        "sceneMode": "impact",
        "title": {
          "id": "Dampak ke Kreator",
          "en": "Impact on the Creator"
        },
        "narrative": {
          "id": "Kreator fiktif merasa karyanya tidak dihargai. Simulasi menunjukkan dampak emosional dan praktis tanpa menyebut platform nyata.",
          "en": "A fictional creator feels their work is undervalued. The simulation shows emotional and practical impact without naming a real platform."
        },
        "tools": [
          {
            "name": {
              "id": "Rasa ditolak",
              "en": "Feeling rejected"
            },
            "how": {
              "id": "Konten tidak mendapat respons.",
              "en": "Content receives no response."
            }
          },
          {
            "name": {
              "id": "Tekanan produksi",
              "en": "Production pressure"
            },
            "how": {
              "id": "Kreator memaksa diri menghasilkan lebih banyak.",
              "en": "Creators push themselves to produce more."
            }
          },
          {
            "name": {
              "id": "Mengubah suara",
              "en": "Changing voice"
            },
            "how": {
              "id": "Kreator meniru gaya lain agar terlihat lagi.",
              "en": "Creators imitate other styles to be seen again."
            }
          }
        ],
        "impact": [
          {
            "id": "Kreativitas jadi tertekan.",
            "en": "Creativity becomes strained."
          },
          {
            "id": "Suara khas bisa hilang.",
            "en": "A distinct voice can disappear."
          }
        ],
        "mitigation": [
          {
            "id": "Jangan mengubah suara hanya karena algoritma.",
            "en": "Do not change your voice only for an algorithm."
          },
          {
            "id": "Bangun audiens dari hubungan nyata.",
            "en": "Build audience from real relationships."
          }
        ]
      },
      {
        "num": "05",
        "slug": "cara-mengatasi",
        "sceneMode": "shield",
        "title": {
          "id": "Cara Mengatasinya",
          "en": "How to Respond"
        },
        "narrative": {
          "id": "Simulasi menutup dengan cara menjaga kesehatan digital. Fokusnya pada kebiasaan dan dukungan, bukan trik teknis yang tidak bisa dijamin.",
          "en": "The simulation closes with digital wellbeing habits. The focus is practice and support, not unverified technical tricks."
        },
        "tools": [
          {
            "name": {
              "id": "Arsip karya",
              "en": "Work archive"
            },
            "how": {
              "id": "Simpan karya di tempat yang kamu kuasai.",
              "en": "Keep work in a place you control."
            }
          },
          {
            "name": {
              "id": "Diversikan kanal",
              "en": "Diversify channels"
            },
            "how": {
              "id": "Jangan bergantung pada satu ruang saja.",
              "en": "Do not rely on one space only."
            }
          },
          {
            "name": {
              "id": "Istirahat",
              "en": "Rest"
            },
            "how": {
              "id": "Berhenti sejenak saat metrik menguras tenaga.",
              "en": "Step away when metrics drain you."
            }
          }
        ],
        "impact": [
          {
            "id": "Kreator merasa lebih tenang.",
            "en": "Creators feel calmer."
          },
          {
            "id": "Nilai karya tidak diukur dari satu angka.",
            "en": "Work is no longer measured by one number."
          }
        ],
        "mitigation": [
          {
            "id": "Tanya kejelasan aturan ke platform.",
            "en": "Ask the platform for clarity."
          },
          {
            "id": "Dukung kreator lain secara langsung.",
            "en": "Support other creators directly."
          }
        ]
      }
    ]
  }
};

export const topicOrder = ["penyadapan", "pengalihan", "opini", "buzzer", "shadowban"];
