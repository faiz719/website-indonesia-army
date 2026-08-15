/* =========================================================
   INDONESIA ARMY — DATA & WEBSITE ENGINE
   ========================================================= */


/* =========================================================
   01. DATA WEBSITE
========================================================= */

const DATA = {

    /* =====================================================
       KATEGORI UTAMA
    ===================================================== */

    categories: [

        {
            id: "kecabangan",
            name: "Kecabangan",
            short: "KECABANGAN",
            number: "01",

            description:
                "Bagian organisasi yang dikelompokkan berdasarkan kecabangan dan bidang masing-masing."
        },

        {
            id: "kesatuan",
            name: "Kesatuan",
            short: "KESATUAN",
            number: "02",

            description:
                "Kesatuan utama yang memiliki struktur dan unit-unit di bawah komandonya."
        }

    ],


    /* =====================================================
       KESATUAN INDUK
       SEKARANG PUNYA DETAIL + STRUKTUR JABATAN
    ===================================================== */

    formations: [

        /* =================================================
           KOSTRAD
        ================================================= */

        {
            id: "kostrad",

            category: "KESATUAN",

            name:
                "Komando Cadangan Strategis Angkatan Darat",

            short:
                "KOSTRAD",

            symbol:
                "K",

            description:
                "Komando Cadangan Strategis Angkatan Darat (KOSTRAD) merupakan kesatuan utama TNI Angkatan Darat yang memiliki sejumlah satuan dan formasi di bawah komandonya.",

            roles: [
                "Panglima KOSTRAD",
                "Kepala Staf KOSTRAD",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Panglima KOSTRAD",
                    name: "Letnan Jenderal TNI MirexmeneV2"
                },
                {
                    position: "Kepala Staf KOSTRAD",
                    name: "Mayor Jenderal TNI Archilla770"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            children: [
                "divisi1",
                "kavaleri",
                "tontaipur"
            ]
        },


        /* =================================================
           KOPASSUS
        ================================================= */

        {
            id: "kopassus",

            category: "KESATUAN",

            name:
                "Komando Pasukan Khusus",

            short:
                "KOPASSUS",

            symbol:
                "K",

            description:
                "Komando Pasukan Khusus (KOPASSUS) merupakan kesatuan TNI Angkatan Darat yang memiliki kemampuan dan tugas khusus serta terdiri dari beberapa satuan di bawah komandonya.",

            roles: [
                "Komandan Jenderal Kopassus",
                "Wakil Komandan Jenderal",
                "Kepala Staf",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Komandan Jenderal Kopassus",
                    name: "Letnan Jenderal TNI erpan110k"
                },
                {
                    position: "Wakil Komandan Jenderal",
                    name: "Mayor Jenderal TNI Bint12351"
                },
                
                {
                    position: "Inspektur kopassus",
                    name: "-"
                },

                {
                    position: " Wakil Inspektur kopassus",
                    name: "-"
                },

                {
                    position: "Staff Intelijen",
                    name: "Pembantu letnan satu WEEPATRICK123"
                },

                {
                    position: "Staff personil",
                    name: "-"
                },

                {
                    position: "staff operasi",
                    name: "-"
                },
            ],

            children: [
                "grup1",
                "grup2",
                "grup3",
                "gultor",
                "pusdiklatpassus"
            ]
        }

    ],


    /* =====================================================
       SEMUA UNIT
    ===================================================== */

    units: [

        /* =================================================
           ================= KECABANGAN ====================
        ================================================= */


        /* =================================================
           INFANTERI
        ================================================= */

        {
            id: "infanteri",

            category: "KECABANGAN",

            parent: "KECABANGAN",

            type: "Kecabangan",

            title:
                "Infanteri",

            subtitle:
                "Kecabangan Infanteri",

            description:
                "Infanteri adalah satuan tempur yang menjadi salah satu unsur utama dalam pelaksanaan operasi darat. Dengan mengutamakan disiplin, keberanian, ketangguhan, dan kemampuan bertempur, Infanteri senantiasa siap melaksanakan tugas dalam berbagai kondisi dan medan. Pantang menyerah, setia kepada tugas, dan selalu siap menjaga kehormatan serta kedaulatan bangsa.",

            roles: [
                "komandan pusat kesenjataan infanteri",
                "wakil komandan pusat kesenjataan infanteri",
                "unsur staf",
                "unsur pelaksana"
            ],

            structure: [
                {
                    position: "Komandan pusat kesenjataan infanteri",
                    name: "Letnan Jenderal TNI rxty221"
                },
                {
                    position: "Wakil komandan pusat kesenjataan infanteri",
                    name: "Mayor Jenderal TNI Kenzzsantry"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/infanteri-1.jpg",
                "assets/images/infanteri-2.jpg",
                "assets/images/infanteri-3.jpg"
            ]
        },


        /* =================================================
           POLISI MILITER
        ================================================= */

        {
            id: "pomad",

            category: "KECABANGAN",

            parent: "KECABANGAN",

            type: "Kecabangan",

            title:
                "Polisi Militer",

            subtitle:
                "Polisi Militer Angkatan Darat",

            description:
                "Polisi Militer adalah satuan yang bertugas menjaga keamanan dan ketertiban di lingkungan Angkatan Darat. Mereka memiliki peran penting dalam pencegahan dan penanganan pelanggaran hukum, serta mendukung operasi militer lainnya.",

            roles: [
                "komandan polisi militer angkatan darat",
                "wakil komandan polisi militer angkatan darat",
                "unsur staf",
                "unsur pelaksana"
            ],

            structure: [
                {
                    position: "Komandan Polisi Militer Angkatan Darat",
                    name: "Letna Jenderal TNI Reyzaa2807"
                },
                {
                    position: "Wakil Komandan Polisi Militer Angkatan Darat",
                    name: "Mayor Jenderal TNI Kev23592"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/pomad-1.jpg",
                "assets/images/pomad-2.jpg",
                "assets/images/pomad-3.jpg"
            ]
        },


        /* =================================================
           DITKUMAD
        ================================================= */

        {
            id: "ditkumad",

            category: "KECABANGAN",

            parent: "KECABANGAN",

            type: "Direktorat",

            title:
                "Direktorat Hukum Angkatan Darat",

            subtitle:
                "Ditkumad",

            description:
                "Tempatkan penjelasan mengenai Direktorat Hukum Angkatan Darat di sini.",

            roles: [
                "Pimpinan / Kepala",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Kepala",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/ditkumad-1.jpg",
                "assets/images/ditkumad-2.jpg",
                "assets/images/ditkumad-3.jpg"
            ]
        },


        /* =================================================
           PUSKERSIN
        ================================================= */

        {
            id: "puskersin",

            category: "KECABANGAN",

            parent: "KECABANGAN",

            type: "Pusat",

            title:
                "Pusat Kerja Sama Internasional",

            subtitle:
                "Pusat Kerja Sama Internasional",

            description:
                "Tempatkan penjelasan mengenai Pusat Kerja Sama Internasional di sini.",

            roles: [
                "Pimpinan / Kepala",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Kepala",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/puskersin-1.jpg",
                "assets/images/puskersin-2.jpg",
                "assets/images/puskersin-3.jpg"
            ]
        },


        /* =================================================
           KODIKLATAD
        ================================================= */

        {
            id: "kodiklatad",

            category: "KECABANGAN",

            parent: "KECABANGAN",

            type:
                "Pembinaan Doktrin, Pendidikan & Latihan",

            title:
                "Komando Pembinaan Doktrin, Pendidikan, dan Latihan",

            subtitle:
                "Kodiklatad",

            description:
                "Tempatkan penjelasan mengenai Komando Pembinaan Doktrin, Pendidikan, dan Latihan di sini.",

            roles: [
                "Pimpinan / Kepala",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Kepala",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/kodiklatad-1.jpg",
                "assets/images/kodiklatad-2.jpg",
                "assets/images/kodiklatad-3.jpg"
            ]
        },


        /* =================================================
           ===================== KOSTRAD ===================
        ================================================= */


        /* =================================================
           DIVISI INFANTERI 1
        ================================================= */

        {
            id: "divisi1",

            category: "KESATUAN",

            parent: "kostrad",

            type:
                "Divisi Infanteri",

            title:
                "Divisi Infanteri 1/Kostrad",

            subtitle:
                "Bagian dari KOSTRAD",

            description:
                "Tempatkan penjelasan mengenai Divisi Infanteri 1/Kostrad di sini.",

            roles: [
                "Panglima / Komandan",
                "Wakil",
                "Kepala Staf",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Panglima / Komandan",
                    name: "ISI NAMA"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA"
                },
                {
                    position: "Kepala Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            gallery: [
                "assets/images/divisi1-1.jpg",
                "assets/images/divisi1-2.jpg",
                "assets/images/divisi1-3.jpg"
            ]
        },


        /* =================================================
           KAVALERI
        ================================================= */

        {
            id: "kavaleri",

            category: "KESATUAN",

            parent: "kostrad",

            type:
                "Kavaleri",

            title:
                "Kavaleri",

            subtitle:
                "Bagian dari KOSTRAD",

            description:
                "Tempatkan penjelasan mengenai Kavaleri di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Kepala Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA"
                },
                {
                    position: "Kepala Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            gallery: [
                "assets/images/kavaleri-1.jpg",
                "assets/images/kavaleri-2.jpg",
                "assets/images/kavaleri-3.jpg"
            ]
        },


        /* =================================================
           TONTAIPUR
        ================================================= */

        {
            id: "tontaipur",

            category: "KESATUAN",

            parent: "kostrad",

            type:
                "Satuan",

            title:
                "Tontaipur",

            subtitle:
                "Bagian dari KOSTRAD",

            description:
                "Tempatkan penjelasan mengenai Tontaipur di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            gallery: [
                "assets/images/tontaipur-1.jpg",
                "assets/images/tontaipur-2.jpg",
                "assets/images/tontaipur-3.jpg"
            ]
        },


        /* =================================================
           ===================== KOPASSUS ==================
        ================================================= */


        /* =================================================
           GRUP 1
        ================================================= */

        {
            id: "grup1",

            category: "KESATUAN",

            parent:
                "kopassus",

            type:
                "Grup",

            title:
                "Grup 1 Kopassus",

            subtitle:
                "Bagian dari Komando Pasukan Khusus",

            description:
                "Tempatkan penjelasan mengenai Grup 1 Kopassus di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Kepala Staf",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Kepala Staf",
                    name: "ISI NAMA KEPALA STAF"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/grup1-1.jpg",
                "assets/images/grup1-2.jpg",
                "assets/images/grup1-3.jpg"
            ]
        },


        /* =================================================
           GRUP 2
        ================================================= */

        {
            id: "grup2",

            category: "KESATUAN",

            parent:
                "kopassus",

            type:
                "Grup",

            title:
                "Grup 2 Kopassus",

            subtitle:
                "Bagian dari Komando Pasukan Khusus",

            description:
                "Tempatkan penjelasan mengenai Grup 2 Kopassus di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Kepala Staf",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Kepala Staf",
                    name: "ISI NAMA KEPALA STAF"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/grup2-1.jpg",
                "assets/images/grup2-2.jpg",
                "assets/images/grup2-3.jpg"
            ]
        },


        /* =================================================
           GRUP 3
        ================================================= */

        {
            id: "grup3",

            category: "KESATUAN",

            parent:
                "kopassus",

            type:
                "Grup",

            title:
                "Grup 3 Kopassus",

            subtitle:
                "Bagian dari Komando Pasukan Khusus",

            description:
                "Tempatkan penjelasan mengenai Grup 3 Kopassus di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Kepala Staf",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA PIMPINAN"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA WAKIL"
                },
                {
                    position: "Kepala Staf",
                    name: "ISI NAMA KEPALA STAF"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA UNSUR STAF"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA UNSUR PELAKSANA"
                }
            ],

            gallery: [
                "assets/images/grup3-1.jpg",
                "assets/images/grup3-2.jpg",
                "assets/images/grup3-3.jpg"
            ]
        },


        /* =================================================
           GULTOR
        ================================================= */

        {
            id: "gultor",

            category: "KESATUAN",

            parent:
                "kopassus",

            type:
                "Satuan",

            title:
                "Satuan Gultor",

            subtitle:
                "Bagian dari Komando Pasukan Khusus",

            description:
                "Tempatkan penjelasan mengenai Satuan Gultor di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            gallery: [
                "assets/images/gultor-1.jpg",
                "assets/images/gultor-2.jpg",
                "assets/images/gultor-3.jpg"
            ]
        },


        /* =================================================
           PUSDIKLATPASSUS
        ================================================= */

        {
            id: "pusdiklatpassus",

            category: "KESATUAN",

            parent:
                "kopassus",

            type:
                "Pusat Pendidikan & Latihan",

            title:
                "Pusat Pendidikan dan Latihan Pasukan Khusus",

            subtitle:
                "Pusdiklatpassus",

            description:
                "Tempatkan penjelasan mengenai Pusat Pendidikan dan Latihan Pasukan Khusus di sini.",

            roles: [
                "Pimpinan / Komandan",
                "Wakil",
                "Unsur Staf",
                "Unsur Pelaksana"
            ],

            structure: [
                {
                    position: "Pimpinan / Komandan",
                    name: "ISI NAMA"
                },
                {
                    position: "Wakil",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Staf",
                    name: "ISI NAMA"
                },
                {
                    position: "Unsur Pelaksana",
                    name: "ISI NAMA"
                }
            ],

            gallery: [
                "assets/images/pusdiklatpassus-1.jpg",
                "assets/images/pusdiklatpassus-2.jpg",
                "assets/images/pusdiklatpassus-3.jpg"
            ]
        }

    ]

};


/* =========================================================
   02. ELEMENT
========================================================= */

const $ = id => document.getElementById(id);

const divisionGrid = $("divisionGrid");
const filters = $("filters");
const unitGrid = $("unitGrid");
const galleryGrid = $("galleryGrid");

let filter = "all";


/* =========================================================
   03. SECURITY / TEXT ESCAPE
========================================================= */

function esc(value) {

    return String(value).replace(
        /[&<>"]/g,

        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;"
        })[char]
    );

}


/* =========================================================
   04. RENDER KATEGORI UTAMA
========================================================= */

function renderDivisions() {

    divisionGrid.innerHTML =
        DATA.categories.map(category => {

            let total = 0;

            if (category.id === "kecabangan") {

                total =
                    DATA.units.filter(
                        unit =>
                            unit.category ===
                            "KECABANGAN"
                    ).length;

            }

            if (category.id === "kesatuan") {

                total =
                    DATA.formations.length;

            }

            return `

                <article
                    class="division reveal"
                    data-category="${category.id}"
                >

                    <span class="num">
                        ${category.short}
                        /
                        ${category.number}
                    </span>

                    <div class="symbol">

                        ${
                            category.id === "kecabangan"
                                ? "C"
                                : "K"
                        }

                    </div>

                    <h3>
                        ${esc(category.name)}
                    </h3>

                    <p>
                        ${esc(category.description)}
                    </p>

                    <footer>

                        <span>

                            ${total}

                            ${
                                category.id === "kesatuan"
                                    ? " KESATUAN"
                                    : " KECABANGAN"
                            }

                        </span>

                        <b>
                            BUKA →
                        </b>

                    </footer>

                </article>

            `;

        }).join("");


    document
        .querySelectorAll("[data-category]")
        .forEach(element => {

            element.onclick = () => {

                filter =
                    element.dataset.category;

                renderFilters();

                renderUnits();

                $("unit").scrollIntoView({
                    behavior: "smooth"
                });

            };

        });

}


/* =========================================================
   05. FILTER
========================================================= */

function renderFilters() {

    const list = [

        ["all", "SEMUA"],

        ["kecabangan", "KECABANGAN"],

        ["kesatuan", "KESATUAN"]

    ];


    filters.innerHTML =
        list.map(item => `

            <button
                class="filter ${
                    filter === item[0]
                        ? "active"
                        : ""
                }"
                data-filter="${item[0]}"
            >

                ${item[1]}

            </button>

        `).join("");


    document
        .querySelectorAll("[data-filter]")
        .forEach(element => {

            element.onclick = () => {

                filter =
                    element.dataset.filter;

                renderFilters();

                renderUnits();

            };

        });

}


/* =========================================================
   06. FILTER UNIT
========================================================= */

function belongs(unit) {

    if (filter === "all") {

        return true;

    }


    if (filter === "kecabangan") {

        return (
            unit.category ===
            "KECABANGAN"
        );

    }


    if (filter === "kesatuan") {

        return (
            unit.category ===
            "KESATUAN"
        );

    }


    return false;

}


/* =========================================================
   07. RENDER UNIT
========================================================= */

function renderUnits() {

    if (filter === "kesatuan") {

        renderFormations();

        return;

    }


    const list =
        DATA.units.filter(
            belongs
        );


    if (!list.length) {

        unitGrid.innerHTML = `

            <div class="unit reveal">

                <small>
                    INFORMATION
                </small>

                <h3>
                    Belum ada data
                </h3>

                <p>
                    Tambahkan unit pada
                    bagian DATA.
                </p>

            </div>

        `;

        observe();

        return;

    }


    renderUnitCards(list);

}


/* =========================================================
   08. RENDER KESATUAN INDUK
========================================================= */

function renderFormations() {

    unitGrid.innerHTML =
        DATA.formations.map(
            (formation, index) => `

                <article
                    class="unit formation-card reveal"
                    data-formation="${formation.id}"
                >

                    <small>

                        KESATUAN /
                        ${String(
                            index + 1
                        ).padStart(2, "0")}

                    </small>


                    <div class="formation-symbol">

                        ${esc(
                            formation.symbol
                        )}

                    </div>


                    <h3>

                        ${esc(
                            formation.name
                        )}

                    </h3>


                    <p>

                        ${esc(
                            formation.description
                        )}

                    </p>


                    <footer>

                        <span>

                            ${
                                formation.children.length
                            }

                            UNIT TERDAFTAR

                        </span>


                        <b>
                            BUKA →
                        </b>

                    </footer>

                </article>

            `
        ).join("");


    document
        .querySelectorAll(
            "[data-formation]"
        )
        .forEach(element => {

            element.onclick = () => {

                const formation =
                    DATA.formations.find(
                        item =>
                            item.id ===
                            element.dataset
                                .formation
                    );


                if (!formation) {

                    return;

                }


                renderFormationDetail(
                    formation
                );

            };

        });


    observe();

}


/* =========================================================
   09. DETAIL KESATUAN INDUK
========================================================= */

function renderFormationDetail(
    formation
) {

    const list =
        DATA.units.filter(
            unit => {

                if (
                    unit.category !==
                    "KESATUAN"
                ) {

                    return false;

                }

                return (
                    unit.parent ===
                    formation.id
                );

            }
        );


    /* =====================================================
       HEADER DETAIL KESATUAN
    ===================================================== */

    const formationHeader = `

        <div class="formation-header reveal">

            <div>

                <small>
                    KESATUAN INDUK
                </small>

                <h2>

                    ${esc(
                        formation.short
                    )}

                </h2>

                <h3>

                    ${esc(
                        formation.name
                    )}

                </h3>

                <p>

                    ${esc(
                        formation.description
                    )}

                </p>

            </div>


            <button
                class="back-formation"
                id="backFormation"
            >

                ← KEMBALI

            </button>

        </div>


        <!-- =============================================
             STRUKTUR JABATAN KESATUAN INDUK
        ============================================== -->

        <div class="formation-structure reveal">

            <div class="structure-title">

                <small>
                    STRUKTUR JABATAN
                </small>

                <h3>
                    Pimpinan & Unsur Organisasi
                </h3>

            </div>

            <div class="structure-chart">

                ${chart(
                    formation.structure
                )}

            </div>

        </div>

    `;


    /* =====================================================
       UNIT DI BAWAH KESATUAN
    ===================================================== */

    let unitsHTML = "";


    if (!list.length) {

        unitsHTML = `

            <div class="unit reveal">

                <small>
                    ${esc(
                        formation.short
                    )}
                </small>

                <h3>
                    Belum ada unit
                </h3>

                <p>
                    Belum ada unit yang
                    terdaftar di bawah
                    kesatuan ini.
                </p>

            </div>

        `;

    } else {

        unitsHTML = `

            <div class="formation-units-title reveal">

                <small>
                    UNIT / SATUAN
                </small>

                <h3>
                    Struktur di bawah ${esc(
                        formation.short
                    )}
                </h3>

            </div>


            <div class="formation-unit-list">

                ${list.map(
                    (unit, index) => `

                        <article
                            class="unit reveal"
                            data-unit="${unit.id}"
                        >

                            <small>

                                ${esc(
                                    formation.short
                                )}

                                /

                                ${String(
                                    index + 1
                                ).padStart(2, "0")}

                            </small>


                            <h3>

                                ${esc(
                                    unit.title
                                )}

                            </h3>


                            <p>

                                ${esc(
                                    unit.subtitle
                                )}

                            </p>


                            <footer>

                                ${esc(
                                    unit.type
                                        .toUpperCase()
                                )}

                                <b>
                                    BUKA →
                                </b>

                            </footer>

                        </article>

                    `
                ).join("")}

            </div>

        `;

    }


    unitGrid.innerHTML =
        formationHeader +
        unitsHTML;


    /* =====================================================
       TOMBOL KEMBALI
    ===================================================== */

    $("backFormation").onclick =
        () => {

            filter =
                "kesatuan";

            renderFilters();

            renderUnits();

        };


    /* =====================================================
       DETAIL UNIT
    ===================================================== */

    document
        .querySelectorAll(
            "[data-unit]"
        )
        .forEach(element => {

            element.onclick = () => {

                openDetail(
                    element.dataset.unit
                );

            };

        });


    observe();

}


/* =========================================================
   10. RENDER UNIT BIASA
========================================================= */

function renderUnitCards(list) {

    unitGrid.innerHTML =
        list.map(
            (unit, index) => `

                <article
                    class="unit reveal"
                    data-unit="${unit.id}"
                >

                    <small>

                        ${esc(
                            unit.category
                        )}

                        /

                        ${String(
                            index + 1
                        ).padStart(2, "0")}

                    </small>


                    <h3>

                        ${esc(
                            unit.title
                        )}

                    </h3>


                    <p>

                        ${esc(
                            unit.subtitle
                        )}

                    </p>


                    <footer>

                        ${esc(
                            unit.type
                                .toUpperCase()
                        )}

                        <b>
                            BUKA →
                        </b>

                    </footer>

                </article>

            `
        ).join("");


    document
        .querySelectorAll(
            "[data-unit]"
        )
        .forEach(element => {

            element.onclick = () => {

                openDetail(
                    element.dataset.unit
                );

            };

        });


    observe();

}


/* =========================================================
   11. GALLERY
========================================================= */

function imageStyle(path) {

    return `
        background-image:
        url("${path}")
    `;

}


function makeGallery(
    container,
    items
) {

    if (!container) {

        return;

    }


    container.innerHTML =
        items.map(
            (path, index) => `

                <article
                    class="gallery ${
                        index === 0
                            ? "tall"
                            : ""
                    }"
                    data-img="${esc(path)}"
                    data-cap="Dokumentasi ${
                        index + 1
                    }"
                >

                    <div
                        class="img"
                        style="${imageStyle(path)}"
                    ></div>


                    <div class="shade"></div>


                    <div class="caption">

                        <small>
                            DOCUMENTATION
                        </small>


                        <b>

                            Foto /
                            Dokumentasi
                            ${index + 1}

                        </b>

                    </div>

                </article>

            `
        ).join("");


    container
        .querySelectorAll(
            ".gallery"
        )
        .forEach(element => {

            element.onclick = () => {

                lightbox(
                    element.dataset.img,
                    element.dataset.cap
                );

            };

        });

}


/* =========================================================
   12. HOME GALLERY
========================================================= */

function renderHomeGallery() {

    const images =
        DATA.units
            .map(
                unit =>
                    unit.gallery[0]
            )
            .filter(Boolean)
            .slice(0, 5);


    makeGallery(
        galleryGrid,
        images
    );

}


/* =========================================================
   13. STRUCTURE JABATAN
========================================================= */

function chart(structure) {

    if (
        !structure ||
        !structure.length
    ) {

        return `

            <div class="node">

                <b>
                    Belum ada struktur
                </b>

            </div>

        `;

    }


    const leader =
        structure[0];


    const children =
        structure.slice(1);


    return `

        <div class="node primary">

            <small>

                ${esc(
                    leader.position
                )}

            </small>


            <b>

                ${esc(
                    leader.name
                )}

            </b>

        </div>


        ${
            children.length
                ? `<div class="connector"></div>`
                : ""
        }


        <div class="children">

            ${children.map(
                item => `

                    <div class="node">

                        <small>

                            ${esc(
                                item.position
                            )}

                        </small>


                        <b>

                            ${esc(
                                item.name
                            )}

                        </b>

                    </div>

                `
            ).join("")}

        </div>

    `;

}


/* =========================================================
   14. DETAIL UNIT
========================================================= */

function openDetail(id) {

    const unit =
        DATA.units.find(
            item =>
                item.id === id
        );


    if (!unit) {

        return;

    }


    $("parent").textContent =
        unit.parent.toUpperCase();


    $("title").textContent =
        unit.title;


    $("subtitle").textContent =
        unit.subtitle;


    $("description").textContent =
        unit.description;


    $("sideParent").textContent =
        unit.parent;


    $("category").textContent =
        unit.category;


    $("count").textContent =
        `${unit.gallery.length} FOTO`;


    $("heroImage").style.backgroundImage =
        `url("${unit.gallery[0]}")`;


    $("roles").innerHTML =
        unit.roles.map(
            role => `

                <li>

                    ${esc(
                        role
                    )}

                </li>

            `
        ).join("");


    $("chart").innerHTML =
        chart(
            unit.structure
        );


    makeGallery(
        $("detailGallery"),
        unit.gallery
    );


    $("modal")
        .classList
        .add("open");


    document.body
        .classList
        .add("lock");


    history.replaceState(
        null,
        "",
        `#unit/${id}`
    );

}


/* =========================================================
   15. CLOSE DETAIL
========================================================= */

function closeDetail() {

    $("modal")
        .classList
        .remove("open");


    document.body
        .classList
        .remove("lock");


    if (
        location.hash.startsWith(
            "#unit/"
        )
    ) {

        history.replaceState(
            null,
            "",
            "#unit"
        );

    }

}


/* =========================================================
   16. LIGHTBOX
========================================================= */

function lightbox(
    src,
    caption
) {

    $("lbImage").src =
        src;


    $("lbText").textContent =
        caption;


    $("lightbox")
        .classList
        .add("open");

}


function closeLightbox() {

    $("lightbox")
        .classList
        .remove("open");


    $("lbImage")
        .removeAttribute(
            "src"
        );

}


/* =========================================================
   17. SCROLL REVEAL
========================================================= */

/* =========================================================
   17. SMOOTH SCROLL REVEAL
========================================================= */

function observe() {

    const elements =
        document.querySelectorAll(
            ".reveal:not(.show)"
        );

    if (!elements.length) {
        return;
    }

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const element =
                        entry.target;

                    /*
                     * Sedikit delay acak supaya
                     * card tidak muncul bersamaan.
                     */
                    const delay =
                        Math.min(
                            Math.random() * 180,
                            180
                        );

                    setTimeout(() => {

                        element.classList.add("show");

                    }, delay);

                    observer.unobserve(element);

                });

            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -40px 0px"
            }
        );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   18. PREMIUM LOADER
========================================================= */

window.addEventListener("load", () => {

    const loader =
        $("loader");

    const progress =
        $("loaderProgress");

    const percent =
        $("loaderPercent");

    if (!loader) {
        return;
    }


    let value = 0;


    const interval =
        setInterval(() => {

            /*
             * Progress dibuat tidak terlalu
             * linear supaya terasa natural.
             */

            const increment =
                Math.floor(
                    Math.random() * 8
                ) + 3;

            value += increment;


            if (value >= 100) {

                value = 100;

                clearInterval(interval);

            }


            if (progress) {

                progress.style.width =
                    `${value}%`;

            }


            if (percent) {

                percent.textContent =
                    `${value}%`;

            }


            if (value === 100) {

                setTimeout(() => {

                    loader.classList.add(
                        "hide"
                    );

                }, 450);

            }

        }, 90);

});


/* =========================================================
   19. NAVBAR SCROLL
========================================================= */

window.addEventListener(
    "scroll",
    () => {

        if ($("navbar")) {

            $("navbar")
                .classList
                .toggle(
                    "scrolled",
                    window.scrollY > 35
                );

        }

    }
);


/* =========================================================
   20. MOBILE MENU
========================================================= */

if ($("hamb")) {

    $("hamb").onclick =
        () => {

            $("nav")
                .classList
                .toggle(
                    "nav-open"
                );

        };

}


document
    .querySelectorAll(
        "nav a"
    )
    .forEach(
        link => {

            link.onclick =
                () => {

                    if ($("nav")) {

                        $("nav")
                            .classList
                            .remove(
                                "nav-open"
                            );

                    }

                };

        }
    );


/* =========================================================
   21. MODAL EVENTS
========================================================= */

if ($("close")) {

    $("close").onclick =
        closeDetail;

}


if ($("backdrop")) {

    $("backdrop").onclick =
        closeDetail;

}


if ($("back")) {

    $("back").onclick =
        closeDetail;

}


/* =========================================================
   22. LIGHTBOX EVENTS
========================================================= */

if ($("lbClose")) {

    $("lbClose").onclick =
        closeLightbox;

}


if ($("lightbox")) {

    $("lightbox").onclick =
        event => {

            if (
                event.target ===
                $("lightbox")
            ) {

                closeLightbox();

            }

        };

}


/* =========================================================
   23. KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            closeLightbox();

            closeDetail();

        }

    }
);


/* =========================================================
   24. OPEN DETAIL FROM URL
========================================================= */

if (
    location.hash.startsWith(
        "#unit/"
    )
) {

    const id =
        location.hash.split(
            "/"
        )[1];

    openDetail(id);

}


/* =========================================================
   25. INITIAL RENDER
========================================================= */

renderDivisions();

renderFilters();

renderUnits();

renderHomeGallery();

observe();