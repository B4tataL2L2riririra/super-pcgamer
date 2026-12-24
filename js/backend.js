// ARQUIVO GERADO por scripts/build-static.js. Não edite.
window.PCSR_SCHEMA = "CREATE TABLE IF NOT EXISTS categories (\n  id TEXT PRIMARY KEY, name TEXT NOT NULL, grp TEXT NOT NULL CHECK (grp IN ('pc','sim')));\nCREATE TABLE IF NOT EXISTS stores (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE);\nCREATE TABLE IF NOT EXISTS products (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '',\n  model TEXT NOT NULL DEFAULT '', category_id TEXT NOT NULL REFERENCES categories(id),\n  description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',\n  type TEXT NOT NULL CHECK (type IN ('real','referencia','personalizado')),\n  dedupe_key TEXT NOT NULL UNIQUE, updated_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS product_specs (\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (product_id, key));\nCREATE TABLE IF NOT EXISTS offers (\n  id INTEGER PRIMARY KEY,\n  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,\n  store_id INTEGER NOT NULL REFERENCES stores(id),\n  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),\n  freight_cents INTEGER CHECK (freight_cents >= 0),\n  url TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,\n  UNIQUE (product_id, store_id));\nCREATE TABLE IF NOT EXISTS price_history (\n  id INTEGER PRIMARY KEY,\n  offer_id INTEGER NOT NULL REFERENCES offers(id) ON DELETE CASCADE,\n  price_cents INTEGER NOT NULL, freight_cents INTEGER, recorded_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS compatibility_rules (\n  id TEXT PRIMARY KEY, description TEXT NOT NULL, definition TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS update_logs (\n  id INTEGER PRIMARY KEY, action TEXT NOT NULL, detail TEXT NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE IF NOT EXISTS base_items (\n  key TEXT PRIMARY KEY, product_id INTEGER NOT NULL, source TEXT NOT NULL, snapshot TEXT NOT NULL);\nCREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);\nPRAGMA user_version = 1;\n";
window.PCSR_DATA = {"data/categories.json":[{"id":"cpu","name":"Processador","grp":"pc"},{"id":"motherboard","name":"Placa-mãe","grp":"pc"},{"id":"gpu","name":"Placa de vídeo","grp":"pc"},{"id":"ram","name":"Memória RAM","grp":"pc"},{"id":"ssd","name":"SSD","grp":"pc"},{"id":"storage","name":"Armazenamento adicional","grp":"pc"},{"id":"psu","name":"Fonte","grp":"pc"},{"id":"case","name":"Gabinete","grp":"pc"},{"id":"cooler","name":"Cooler","grp":"pc"},{"id":"fan","name":"Ventoinhas","grp":"pc"},{"id":"monitor","name":"Monitor","grp":"pc"},{"id":"keyboard","name":"Teclado","grp":"pc"},{"id":"mouse","name":"Mouse","grp":"pc"},{"id":"headset","name":"Headset","grp":"pc"},{"id":"peripheral","name":"Outros periféricos","grp":"pc"},{"id":"wheel","name":"Volante","grp":"sim"},{"id":"base-dd","name":"Base Direct Drive","grp":"sim"},{"id":"base-belt-gear","name":"Base por correia ou engrenagem","grp":"sim"},{"id":"pedals","name":"Pedais","grp":"sim"},{"id":"pedals-loadcell","name":"Pedais com Load Cell","grp":"sim"},{"id":"shifter","name":"Câmbio","grp":"sim"},{"id":"handbrake","name":"Freio de mão","grp":"sim"},{"id":"cockpit","name":"Cockpit","grp":"sim"},{"id":"seat","name":"Banco","grp":"sim"},{"id":"mount","name":"Suportes","grp":"sim"},{"id":"ultrawide","name":"Ultrawide","grp":"sim"},{"id":"triple","name":"Triple Screen","grp":"sim"},{"id":"vr","name":"VR","grp":"sim"},{"id":"motion","name":"Sistema de movimento","grp":"sim"},{"id":"sim-accessory","name":"Acessórios","grp":"sim"}],"data/catalogo.json":{"version":1,"products":[{"id":"motherboard-b550m-ds3h-rev.-1.5","name":"Gigabyte B550M DS3H","brand":"Gigabyte","model":"B550M DS3H (Rev. 1.5)","category":"motherboard","description":"Placa-mãe mATX com chipset AMD B550 e memória DDR4.","image":"","specs":{"socket":"AM4","chipset":"B550","form_factor":"mATX","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"m2_slots":2},"type":"real"},{"id":"gpu-11324-01-20g","name":"Sapphire Pulse Radeon RX 7600 8GB","brand":"Sapphire","model":"11324-01-20G","category":"gpu","description":"Placa de vídeo Radeon RX 7600 com 8 GB GDDR6.","image":"","specs":{"vram_gb":8,"memory_type":"GDDR6","length_mm":240,"pcie_8pin":1,"pcie_16pin":0,"recommended_psu_w":550,"board_power_w":185},"type":"real"},{"id":"ram-kf432c16bbk2-16","name":"Kingston FURY Beast 16GB (2x8GB) DDR4 3200 CL16","brand":"Kingston","model":"KF432C16BBK2/16","category":"ram","description":"Kit de memória DDR4 com dois módulos de 8 GB, perfil XMP.","image":"","specs":{"capacity_gb":16,"modules":2,"module_capacity_gb":8,"memory_type":"DDR4","speed_mhz":3200,"cas_latency":16,"voltage_v":1.35},"type":"real"},{"id":"cpu-amd-r9-9950x3d","name":"AMD Ryzen 9 9950X3D","brand":"AMD","model":"100-100000719WOF","category":"cpu","description":"Processador desktop AMD Zen 5 de 16 núcleos com tecnologia 3D V-Cache de 2ª geração.","image":"","specs":{"cores":16,"threads":32,"base_clock_ghz":4.3,"boost_clock_ghz":5.7,"l3_cache_mb":128,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":170,"ppt_w":230,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-9900x3d","name":"AMD Ryzen 9 9900X3D","brand":"AMD","model":"100-100001368WOF","category":"cpu","description":"Processador desktop AMD Zen 5 de 12 núcleos com 3D V-Cache.","image":"","specs":{"cores":12,"threads":24,"base_clock_ghz":4.4,"boost_clock_ghz":5.5,"l3_cache_mb":128,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9900x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-9800x3d","name":"AMD Ryzen 7 9800X3D","brand":"AMD","model":"100-100001084WOF","category":"cpu","description":"Processador desktop gamer AMD Zen 5 de 8 núcleos com 3D V-Cache posicionado abaixo do CCD.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":4.7,"boost_clock_ghz":5.2,"l3_cache_mb":96,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-9950x","name":"AMD Ryzen 9 9950X","brand":"AMD","model":"100-100001277WOF","category":"cpu","description":"Processador flagship AMD Zen 5 de 16 núcleos e 32 threads.","image":"","specs":{"cores":16,"threads":32,"base_clock_ghz":4.3,"boost_clock_ghz":5.7,"l3_cache_mb":64,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":170,"ppt_w":230,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9950x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-9900x","name":"AMD Ryzen 9 9900X","brand":"AMD","model":"100-100000662WOF","category":"cpu","description":"Processador AMD Zen 5 de 12 núcleos e 24 threads.","image":"","specs":{"cores":12,"threads":24,"base_clock_ghz":4.4,"boost_clock_ghz":5.6,"l3_cache_mb":64,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9900x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-9700x","name":"AMD Ryzen 7 9700X","brand":"AMD","model":"100-100001404WOF","category":"cpu","description":"Processador AMD Zen 5 de 8 núcleos e 16 threads com TDP de 65W.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3.8,"boost_clock_ghz":5.5,"l3_cache_mb":32,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-9600x","name":"AMD Ryzen 5 9600X","brand":"AMD","model":"100-100001405WOF","category":"cpu","description":"Processador AMD Zen 5 de 6 núcleos e 12 threads.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.9,"boost_clock_ghz":5.4,"l3_cache_mb":32,"architecture":"Zen 5","process_nm":4,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/9000-series/amd-ryzen-5-9600x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-7950x3d","name":"AMD Ryzen 9 7950X3D","brand":"AMD","model":"100-100000908WOF","category":"cpu","description":"Processador Zen 4 de 16 núcleos com 3D V-Cache.","image":"","specs":{"cores":16,"threads":32,"base_clock_ghz":4.2,"boost_clock_ghz":5.7,"l3_cache_mb":128,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7950x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-7900x3d","name":"AMD Ryzen 9 7900X3D","brand":"AMD","model":"100-100000909WOF","category":"cpu","description":"Processador Zen 4 de 12 núcleos com 3D V-Cache.","image":"","specs":{"cores":12,"threads":24,"base_clock_ghz":4.4,"boost_clock_ghz":5.6,"l3_cache_mb":128,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7900x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-7800x3d","name":"AMD Ryzen 7 7800X3D","brand":"AMD","model":"100-100000910WOF","category":"cpu","description":"Processador gamer Zen 4 de 8 núcleos e 96MB de cache L3.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":4.2,"boost_clock_ghz":5,"l3_cache_mb":96,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":120,"ppt_w":162,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7800x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-7950x","name":"AMD Ryzen 9 7950X","brand":"AMD","model":"100-100000514WOF","category":"cpu","description":"Processador Zen 4 de 16 núcleos e 32 threads.","image":"","specs":{"cores":16,"threads":32,"base_clock_ghz":4.5,"boost_clock_ghz":5.7,"l3_cache_mb":64,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":170,"ppt_w":230,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7950x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-7900","name":"AMD Ryzen 9 7900","brand":"AMD","model":"100-100000590BOX","category":"cpu","description":"Processador Zen 4 de 12 núcleos e 65W TDP com cooler Wraith Prism.","image":"","specs":{"cores":12,"threads":24,"base_clock_ghz":3.7,"boost_clock_ghz":5.4,"l3_cache_mb":64,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"AMD Wraith Prism","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7900.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-7700x","name":"AMD Ryzen 7 7700X","brand":"AMD","model":"100-100000591WOF","category":"cpu","description":"Processador Zen 4 de 8 núcleos e 16 threads.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":4.5,"boost_clock_ghz":5.4,"l3_cache_mb":32,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":105,"ppt_w":142,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7700x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-7700","name":"AMD Ryzen 7 7700","brand":"AMD","model":"100-100000592BOX","category":"cpu","description":"Processador Zen 4 de 8 núcleos e 65W TDP com cooler Wraith Prism.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3.8,"boost_clock_ghz":5.3,"l3_cache_mb":32,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"AMD Wraith Prism","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7700.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-7600x","name":"AMD Ryzen 5 7600X","brand":"AMD","model":"100-100000593WOF","category":"cpu","description":"Processador Zen 4 de 6 núcleos e 12 threads.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":4.7,"boost_clock_ghz":5.3,"l3_cache_mb":32,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"tdp_w":105,"ppt_w":142,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-7600","name":"AMD Ryzen 5 7600","brand":"AMD","model":"100-100001015BOX","category":"cpu","description":"Processador Zen 4 de 6 núcleos e 65W TDP com cooler Wraith Stealth.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.8,"boost_clock_ghz":5.1,"l3_cache_mb":32,"architecture":"Zen 4","process_nm":5,"integrated_graphics":"AMD Radeon Graphics (2 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-7500f","name":"AMD Ryzen 5 7500F","brand":"AMD","model":"100-000000597","category":"cpu","description":"Processador Zen 4 de 6 núcleos sem vídeo integrado para plataforma AM5.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.7,"boost_clock_ghz":5,"l3_cache_mb":32,"architecture":"Zen 4","process_nm":5,"unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7500f.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-8700g","name":"AMD Ryzen 7 8700G","brand":"AMD","model":"100-100001236BOX","category":"cpu","description":"APU desktop Zen 4 de 8 núcleos com gráficos integrados Radeon 780M.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":4.2,"boost_clock_ghz":5.1,"l3_cache_mb":16,"architecture":"Zen 4","process_nm":4,"integrated_graphics":"AMD Radeon 780M (12 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"4.0","cooler_included":true,"included_cooler_model":"AMD Wraith Spire","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/8000-series/amd-ryzen-7-8700g.html","status":"atual","subcategoria":"APU Desktop"},"type":"real"},{"id":"cpu-amd-r5-8600g","name":"AMD Ryzen 5 8600G","brand":"AMD","model":"100-100001237BOX","category":"cpu","description":"APU desktop Zen 4 de 6 núcleos com gráficos integrados Radeon 760M.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":4.3,"boost_clock_ghz":5,"l3_cache_mb":16,"architecture":"Zen 4","process_nm":4,"integrated_graphics":"AMD Radeon 760M (8 CUs)","unlocked":true,"socket":"AM5","memory_type":"DDR5","max_memory_speed_mts":5200,"memory_channels":2,"pcie_version":"4.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/8000-series/amd-ryzen-5-8600g.html","status":"atual","subcategoria":"APU Desktop"},"type":"real"},{"id":"cpu-amd-r7-5800x3d","name":"AMD Ryzen 7 5800X3D","brand":"AMD","model":"100-100000651WOF","category":"cpu","description":"Processador AM4 Zen 3 de 8 núcleos com 3D V-Cache de 96MB.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3.4,"boost_clock_ghz":4.5,"l3_cache_mb":96,"architecture":"Zen 3","process_nm":7,"unlocked":false,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":false,"tdp_w":105,"ppt_w":142,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5800x3d.html","status":"descontinuado","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-5700x3d","name":"AMD Ryzen 7 5700X3D","brand":"AMD","model":"100-100001503WOF","category":"cpu","description":"Processador AM4 Zen 3 de 8 núcleos com 96MB L3 Cache.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3,"boost_clock_ghz":4.1,"l3_cache_mb":96,"architecture":"Zen 3","process_nm":7,"unlocked":false,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":false,"tdp_w":105,"ppt_w":142,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5700x3d.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r9-5950x","name":"AMD Ryzen 9 5950X","brand":"AMD","model":"100-100000059WOF","category":"cpu","description":"Processador AM4 Zen 3 de 16 núcleos e 32 threads.","image":"","specs":{"cores":16,"threads":32,"base_clock_ghz":3.4,"boost_clock_ghz":4.9,"l3_cache_mb":64,"architecture":"Zen 3","process_nm":7,"unlocked":true,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":false,"tdp_w":105,"ppt_w":142,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-9-5950x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r7-5700x","name":"AMD Ryzen 7 5700X","brand":"AMD","model":"100-100000926WOF","category":"cpu","description":"Processador AM4 Zen 3 de 8 núcleos e 65W TDP.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3.4,"boost_clock_ghz":4.6,"l3_cache_mb":32,"architecture":"Zen 3","process_nm":7,"unlocked":true,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":false,"tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5700x.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-100-100000927box","name":"AMD Ryzen 5 5600","brand":"AMD","model":"100-100000927BOX","category":"cpu","description":"Processador AM4 Zen 3 de 6 núcleos e 12 threads com cooler Wraith Stealth.","image":"","specs":{"socket":"AM4","cores":6,"threads":12,"base_clock_ghz":3.5,"boost_clock_ghz":4.4,"tdp_w":65,"l3_cache_mb":32,"architecture":"Zen 3","process_nm":7,"unlocked":true,"memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5600.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-5600g","name":"AMD Ryzen 5 5600G","brand":"AMD","model":"100-100000252BOX","category":"cpu","description":"APU AM4 Zen 3 de 6 núcleos com gráficos Radeon Vega 7.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.9,"boost_clock_ghz":4.4,"l3_cache_mb":16,"architecture":"Zen 3 (Cezanne)","process_nm":7,"integrated_graphics":"AMD Radeon Graphics (7 CUs)","unlocked":true,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"3.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5600g.html","status":"atual","subcategoria":"APU Desktop"},"type":"real"},{"id":"cpu-amd-r5-5500","name":"AMD Ryzen 5 5500","brand":"AMD","model":"100-100000457BOX","category":"cpu","description":"Processador AM4 Zen 3 de 6 núcleos sem vídeo integrado e PCIe 3.0.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.6,"boost_clock_ghz":4.2,"l3_cache_mb":16,"architecture":"Zen 3 (Cezanne)","process_nm":7,"unlocked":true,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"3.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5500.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-amd-r5-3600","name":"AMD Ryzen 5 3600","brand":"AMD","model":"100-100000031BOX","category":"cpu","description":"Processador AM4 Zen 2 de 6 núcleos e 12 threads.","image":"","specs":{"cores":6,"threads":12,"base_clock_ghz":3.6,"boost_clock_ghz":4.2,"l3_cache_mb":32,"architecture":"Zen 2","process_nm":7,"unlocked":true,"socket":"AM4","memory_type":"DDR4","max_memory_speed_mts":3200,"memory_channels":2,"pcie_version":"4.0","cooler_included":true,"included_cooler_model":"AMD Wraith Stealth","tdp_w":65,"ppt_w":88,"site_oficial":"https://www.amd.com/pt/products/processors/desktops/ryzen/3000-series/amd-ryzen-5-3600.html","status":"legado","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-u9-285k","name":"Intel Core Ultra 9 285K","brand":"Intel","model":"BX80768285K","category":"cpu","description":"Processador flagship Intel Arrow Lake-S de 24 núcleos (8P + 16E) para socket LGA1851.","image":"","specs":{"cores":24,"p_cores":8,"e_cores":16,"threads":24,"base_clock_ghz":3.7,"boost_clock_ghz":5.7,"l3_cache_mb":36,"architecture":"Arrow Lake-S","integrated_graphics":"Intel Graphics (4 Xe-cores)","unlocked":true,"socket":"LGA1851","memory_type":"DDR5","max_memory_speed_mts":6400,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":250,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/241060/intel-core-ultra-9-processor-285k-36m-cache-up-to-5-70-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-u7-265k","name":"Intel Core Ultra 7 265K","brand":"Intel","model":"BX80768265K","category":"cpu","description":"Processador Intel Arrow Lake-S de 20 núcleos (8P + 12E) para socket LGA1851.","image":"","specs":{"cores":20,"p_cores":8,"e_cores":12,"threads":20,"base_clock_ghz":3.9,"boost_clock_ghz":5.5,"l3_cache_mb":30,"architecture":"Arrow Lake-S","integrated_graphics":"Intel Graphics (4 Xe-cores)","unlocked":true,"socket":"LGA1851","memory_type":"DDR5","max_memory_speed_mts":6400,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":250,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/241063/intel-core-ultra-7-processor-265k-30m-cache-up-to-5-50-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-u7-265kf","name":"Intel Core Ultra 7 265KF","brand":"Intel","model":"BX80768265KF","category":"cpu","description":"Processador Intel Arrow Lake-S de 20 núcleos (8P + 12E) sem gráficos integrados.","image":"","specs":{"cores":20,"p_cores":8,"e_cores":12,"threads":20,"base_clock_ghz":3.9,"boost_clock_ghz":5.5,"l3_cache_mb":30,"architecture":"Arrow Lake-S","unlocked":true,"socket":"LGA1851","memory_type":"DDR5","max_memory_speed_mts":6400,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":250,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/241062/intel-core-ultra-7-processor-265kf-30m-cache-up-to-5-50-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-u5-245k","name":"Intel Core Ultra 5 245K","brand":"Intel","model":"BX80768245K","category":"cpu","description":"Processador Intel Arrow Lake-S de 14 núcleos (6P + 8E) para socket LGA1851.","image":"","specs":{"cores":14,"p_cores":6,"e_cores":8,"threads":14,"base_clock_ghz":4.2,"boost_clock_ghz":5.2,"l3_cache_mb":24,"architecture":"Arrow Lake-S","integrated_graphics":"Intel Graphics (4 Xe-cores)","unlocked":true,"socket":"LGA1851","memory_type":"DDR5","max_memory_speed_mts":6400,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":159,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/241067/intel-core-ultra-5-processor-245k-24m-cache-up-to-5-20-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i9-14900k","name":"Intel Core i9-14900K","brand":"Intel","model":"BX8071514900K","category":"cpu","description":"Processador Intel Raptor Lake Refresh de 24 núcleos (8P + 16E) e 32 threads.","image":"","specs":{"cores":24,"p_cores":8,"e_cores":16,"threads":32,"base_clock_ghz":3.2,"boost_clock_ghz":6,"l3_cache_mb":36,"architecture":"Raptor Lake Refresh","integrated_graphics":"Intel UHD Graphics 770","unlocked":true,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":253,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/236773/intel-core-i9-processor-14900k-36m-cache-up-to-6-00-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i7-14700k","name":"Intel Core i7-14700K","brand":"Intel","model":"BX8071514700K","category":"cpu","description":"Processador Intel Raptor Lake Refresh de 20 núcleos (8P + 12E) e 28 threads.","image":"","specs":{"cores":20,"p_cores":8,"e_cores":12,"threads":28,"base_clock_ghz":3.4,"boost_clock_ghz":5.6,"l3_cache_mb":33,"architecture":"Raptor Lake Refresh","integrated_graphics":"Intel UHD Graphics 770","unlocked":true,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":253,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/236783/intel-core-i7-processor-14700k-33m-cache-up-to-5-60-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i5-14600k","name":"Intel Core i5-14600K","brand":"Intel","model":"BX8071514600K","category":"cpu","description":"Processador Intel Raptor Lake Refresh de 14 núcleos (6P + 8E) e 20 threads.","image":"","specs":{"cores":14,"p_cores":6,"e_cores":8,"threads":20,"base_clock_ghz":3.5,"boost_clock_ghz":5.3,"l3_cache_mb":24,"architecture":"Raptor Lake Refresh","integrated_graphics":"Intel UHD Graphics 770","unlocked":true,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":181,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/236799/intel-core-i5-processor-14600k-24m-cache-up-to-5-30-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i5-14400f","name":"Intel Core i5-14400F","brand":"Intel","model":"BX8071514400F","category":"cpu","description":"Processador Intel de 10 núcleos (6P + 4E) e 16 threads sem gráficos integrados.","image":"","specs":{"cores":10,"p_cores":6,"e_cores":4,"threads":16,"base_clock_ghz":2.5,"boost_clock_ghz":4.7,"l3_cache_mb":20,"architecture":"Raptor Lake Refresh","unlocked":false,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":4800,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"Intel Laminar RM1","processor_base_power_w":65,"max_turbo_power_w":148,"tdp_w":65,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/236777/intel-core-i5-processor-14400f-20m-cache-up-to-4-70-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i5-13600k","name":"Intel Core i5-13600K","brand":"Intel","model":"BX8071513600K","category":"cpu","description":"Processador Intel Raptor Lake de 14 núcleos (6P + 8E) e 20 threads.","image":"","specs":{"cores":14,"p_cores":6,"e_cores":8,"threads":20,"base_clock_ghz":3.5,"boost_clock_ghz":5.1,"l3_cache_mb":24,"architecture":"Raptor Lake","integrated_graphics":"Intel UHD Graphics 770","unlocked":true,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":5600,"memory_channels":2,"pcie_version":"5.0","cooler_included":false,"processor_base_power_w":125,"max_turbo_power_w":181,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/230493/intel-core-i5-13600k-processor-24m-cache-up-to-5-10-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i5-12400f","name":"Intel Core i5-12400F","brand":"Intel","model":"BX8071512400F","category":"cpu","description":"Processador Intel Alder Lake de 6 P-cores e 12 threads sem vídeo integrado.","image":"","specs":{"cores":6,"p_cores":6,"e_cores":0,"threads":12,"base_clock_ghz":2.5,"boost_clock_ghz":4.4,"l3_cache_mb":18,"architecture":"Alder Lake","unlocked":false,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":4800,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"Intel Laminar RM1","processor_base_power_w":65,"max_turbo_power_w":117,"tdp_w":65,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/134587/intel-core-i5-12400f-processor-18m-cache-up-to-4-40-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i3-12100f","name":"Intel Core i3-12100F","brand":"Intel","model":"BX8071512100F","category":"cpu","description":"Processador de entrada Intel Alder Lake de 4 P-cores e 8 threads.","image":"","specs":{"cores":4,"p_cores":4,"e_cores":0,"threads":8,"base_clock_ghz":3.3,"boost_clock_ghz":4.3,"l3_cache_mb":12,"architecture":"Alder Lake","unlocked":false,"socket":"LGA1700","memory_type":"DDR4, DDR5","max_memory_speed_mts":4800,"memory_channels":2,"pcie_version":"5.0","cooler_included":true,"included_cooler_model":"Intel Laminar RM1","processor_base_power_w":58,"max_turbo_power_w":89,"tdp_w":58,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/132223/intel-core-i3-12100f-processor-12m-cache-up-to-4-30-ghz/specifications.html","status":"atual","subcategoria":"Desktop Processor"},"type":"real"},{"id":"cpu-intel-i7-10700k","name":"Intel Core i7-10700K","brand":"Intel","model":"BX8070110700K","category":"cpu","description":"Processador legado Intel Comet Lake de 8 núcleos e 16 threads para socket LGA1200.","image":"","specs":{"cores":8,"threads":16,"base_clock_ghz":3.8,"boost_clock_ghz":5.1,"l3_cache_mb":16,"architecture":"Comet Lake","integrated_graphics":"Intel UHD Graphics 630","unlocked":true,"socket":"LGA1200","memory_type":"DDR4","max_memory_speed_mts":2933,"memory_channels":2,"pcie_version":"3.0","cooler_included":false,"tdp_w":125,"site_oficial":"https://www.intel.com.br/content/www/br/pt/products/sku/199335/intel-core-i7-10700k-processor-16m-cache-up-to-5-10-ghz/specifications.html","status":"legado","subcategoria":"Desktop Processor"},"type":"real"},{"id":"mb-asus-rog-crosshair-x870e-hero","name":"ASUS ROG Crosshair X870E Hero","brand":"ASUS","model":"90MB1IE0-M0EAY0","category":"motherboard","description":"Placa-mãe entusiasta ATX AMD X870E com suporte DDR5, PCIe 5.0, USB4 e Wi-Fi 7.","image":"","specs":{"chipset":"AMD X870E","form_factor":"ATX","vrm_phases":"18+2+2","m2_slots":5,"sata_ports":4,"wifi":"Wi-Fi 7","lan":"5GbE + 2.5GbE","socket":"AM5","supported_cpu_families":"Ryzen 7000, Ryzen 8000, Ryzen 9000","memory_type":"DDR5","memory_slots":4,"max_memory_gb":192,"max_memory_mts":8600,"pcie_x16_slots":"version: 5.0; lanes: 16","length_mm":305,"width_mm":244,"site_oficial":"https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x870e-hero/","status":"atual","subcategoria":"AM5 Motherboard"},"type":"real"},{"id":"mb-msi-mag-b650-tomahawk-wifi","name":"MSI MAG B650 TOMAHAWK WIFI","brand":"MSI","model":"7D75-001R","category":"motherboard","description":"Placa-mãe ATX AMD B650 com VRM 14+2+1, DDR5, 3 slots M.2 e Wi-Fi 6E.","image":"","specs":{"chipset":"AMD B650","form_factor":"ATX","vrm_phases":"14+2+1","m2_slots":3,"sata_ports":6,"wifi":"Wi-Fi 6E","lan":"2.5GbE","socket":"AM5","supported_cpu_families":"Ryzen 7000, Ryzen 8000, Ryzen 9000","memory_type":"DDR5","memory_slots":4,"max_memory_gb":192,"max_memory_mts":7600,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":305,"width_mm":244,"site_oficial":"https://www.msi.com/Motherboard/MAG-B650-TOMAHAWK-WIFI","status":"atual","subcategoria":"AM5 Motherboard"},"type":"real"},{"id":"mb-gigabyte-b650m-ds3h","name":"Gigabyte B650M DS3H","brand":"Gigabyte","model":"B650M DS3H","category":"motherboard","description":"Placa-mãe Micro-ATX AMD B650 com suporte DDR5, 2 slots M.2 PCIe 4.0 e rede 2.5GbE.","image":"","specs":{"chipset":"AMD B650","form_factor":"Micro-ATX","vrm_phases":"6+2+1","m2_slots":2,"sata_ports":4,"lan":"2.5GbE","socket":"AM5","supported_cpu_families":"Ryzen 7000, Ryzen 8000, Ryzen 9000","memory_type":"DDR5","memory_slots":4,"max_memory_gb":192,"max_memory_mts":6400,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":244,"width_mm":244,"site_oficial":"https://www.gigabyte.com/Motherboard/B650M-DS3H-rev-10-11-12","status":"atual","subcategoria":"AM5 Motherboard"},"type":"real"},{"id":"mb-asus-rog-strix-b650e-i-gaming-wifi","name":"ASUS ROG Strix B650E-I Gaming WiFi","brand":"ASUS","model":"90MB1BI0-M0EAY0","category":"motherboard","description":"Placa-mãe Mini-ITX AMD B650E com PCIe 5.0 x16, DDR5 e Wi-Fi 6E.","image":"","specs":{"chipset":"AMD B650E","form_factor":"Mini-ITX","vrm_phases":"10+2","m2_slots":2,"sata_ports":2,"wifi":"Wi-Fi 6E","lan":"2.5GbE","socket":"AM5","supported_cpu_families":"Ryzen 7000, Ryzen 8000, Ryzen 9000","memory_type":"DDR5","memory_slots":2,"max_memory_gb":96,"max_memory_mts":6400,"pcie_x16_slots":"version: 5.0; lanes: 16","length_mm":170,"width_mm":170,"site_oficial":"https://rog.asus.com/motherboards/rog-strix/rog-strix-b650e-i-gaming-wifi-model/","status":"atual","subcategoria":"AM5 Motherboard"},"type":"real"},{"id":"mb-asus-tuf-gaming-b550m-plus","name":"ASUS TUF Gaming B550M-Plus","brand":"ASUS","model":"90MB14A0-M0EAY0","category":"motherboard","description":"Placa-mãe Micro-ATX AMD B550 para Ryzen AM4 com DDR4 e PCIe 4.0.","image":"","specs":{"chipset":"AMD B550","form_factor":"Micro-ATX","vrm_phases":"8+2","m2_slots":2,"sata_ports":4,"lan":"2.5GbE","socket":"AM4","supported_cpu_families":"Ryzen 3000, Ryzen 4000, Ryzen 5000","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"max_memory_mts":4866,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":244,"width_mm":244,"site_oficial":"https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b550m-plus/","status":"atual","subcategoria":"AM4 Motherboard"},"type":"real"},{"id":"mb-msi-b550-a-pro","name":"MSI B550-A PRO","brand":"MSI","model":"7C56-002R","category":"motherboard","description":"Placa-mãe ATX AMD B550 com DDR4, PCIe 4.0 e dissipador M.2 Shield Frozr.","image":"","specs":{"chipset":"AMD B550","form_factor":"ATX","vrm_phases":"10+2+1","m2_slots":2,"sata_ports":6,"lan":"1GbE","socket":"AM4","supported_cpu_families":"Ryzen 3000, Ryzen 4000, Ryzen 5000","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"max_memory_mts":4400,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":305,"width_mm":244,"site_oficial":"https://www.msi.com/Motherboard/B550-A-PRO","status":"atual","subcategoria":"AM4 Motherboard"},"type":"real"},{"id":"mb-gigabyte-a520m-ds3h","name":"Gigabyte A520M DS3H","brand":"Gigabyte","model":"A520M DS3H","category":"motherboard","description":"Placa-mãe de entrada Micro-ATX AMD A520 para Ryzen AM4 com DDR4 e PCIe 3.0.","image":"","specs":{"chipset":"AMD A520","form_factor":"Micro-ATX","vrm_phases":"5+3","m2_slots":1,"sata_ports":4,"lan":"1GbE","socket":"AM4","supported_cpu_families":"Ryzen 3000, Ryzen 4000, Ryzen 5000","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"max_memory_mts":4733,"pcie_x16_slots":"version: 3.0; lanes: 16","length_mm":244,"width_mm":244,"site_oficial":"https://www.gigabyte.com/Motherboard/A520M-DS3H-rev-1x","status":"atual","subcategoria":"AM4 Motherboard"},"type":"real"},{"id":"mb-asus-rog-maximus-z890-hero","name":"ASUS ROG Maximus Z890 Hero","brand":"ASUS","model":"90MB1ID0-M0EAY0","category":"motherboard","description":"Placa-mãe flagship Intel Z890 LGA1851 com suporte DDR5, Thunderbolt 4 e Wi-Fi 7.","image":"","specs":{"chipset":"Intel Z890","form_factor":"ATX","vrm_phases":"22+1+2+2","m2_slots":6,"sata_ports":4,"wifi":"Wi-Fi 7","lan":"5GbE + 2.5GbE","socket":"LGA1851","supported_cpu_families":"Intel Core Ultra Series 2","memory_type":"DDR5","memory_slots":4,"max_memory_gb":192,"max_memory_mts":9200,"pcie_x16_slots":"version: 5.0; lanes: 16","length_mm":305,"width_mm":244,"site_oficial":"https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/","status":"atual","subcategoria":"LGA1851 Motherboard"},"type":"real"},{"id":"mb-msi-mag-z790-tomahawk-wifi","name":"MSI MAG Z790 TOMAHAWK WIFI","brand":"MSI","model":"7D91-009R","category":"motherboard","description":"Placa-mãe ATX Intel Z790 LGA1700 para CPUs Intel 12ª/13ª/14ª geração com DDR5.","image":"","specs":{"chipset":"Intel Z790","form_factor":"ATX","vrm_phases":"16+1+1","m2_slots":4,"sata_ports":7,"wifi":"Wi-Fi 6E","lan":"2.5GbE","socket":"LGA1700","supported_cpu_families":"Intel Core 12th Gen, Intel Core 13th Gen, Intel Core 14th Gen","memory_type":"DDR5","memory_slots":4,"max_memory_gb":192,"max_memory_mts":7200,"pcie_x16_slots":"version: 5.0; lanes: 16","length_mm":305,"width_mm":244,"site_oficial":"https://www.msi.com/Motherboard/MAG-Z790-TOMAHAWK-WIFI","status":"atual","subcategoria":"LGA1700 Motherboard"},"type":"real"},{"id":"mb-asus-prime-b760m-a-wifi-d4","name":"ASUS PRIME B760M-A WIFI D4","brand":"ASUS","model":"90MB1DC0-M0EAY0","category":"motherboard","description":"Placa-mãe Micro-ATX Intel B760 LGA1700 compatível com memórias DDR4.","image":"","specs":{"chipset":"Intel B760","form_factor":"Micro-ATX","m2_slots":2,"sata_ports":4,"wifi":"Wi-Fi 6","lan":"2.5GbE","socket":"LGA1700","supported_cpu_families":"Intel Core 12th Gen, Intel Core 13th Gen, Intel Core 14th Gen","memory_type":"DDR4","memory_slots":4,"max_memory_gb":128,"max_memory_mts":5333,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":244,"width_mm":244,"site_oficial":"https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-a-wifi-d4/","status":"atual","subcategoria":"LGA1700 Motherboard"},"type":"real"},{"id":"mb-gigabyte-h610m-h-ddr4","name":"Gigabyte H610M H DDR4","brand":"Gigabyte","model":"H610M H DDR4","category":"motherboard","description":"Placa-mãe Micro-ATX de entrada Intel H610 LGA1700 com 2 slots DDR4.","image":"","specs":{"chipset":"Intel H610","form_factor":"Micro-ATX","m2_slots":1,"sata_ports":4,"lan":"1GbE","socket":"LGA1700","supported_cpu_families":"Intel Core 12th Gen, Intel Core 13th Gen, Intel Core 14th Gen","memory_type":"DDR4","memory_slots":2,"max_memory_gb":64,"max_memory_mts":3200,"pcie_x16_slots":"version: 4.0; lanes: 16","length_mm":230,"width_mm":215,"site_oficial":"https://www.gigabyte.com/Motherboard/H610M-H-DDR4-rev-10","status":"atual","subcategoria":"LGA1700 Motherboard"},"type":"real"},{"id":"gpu-nvidia-rtx-5090-fe-32gb","name":"NVIDIA GeForce RTX 5090 Founders Edition 32GB","brand":"NVIDIA","model":"GeForce RTX 5090 Founders Edition","category":"gpu","description":"Placa de vídeo entusiasta arquitetura Blackwell com 32GB GDDR7 e design dual-slot.","image":"","specs":{"gpu_chip":"GB202","architecture":"Blackwell","vram_gb":32,"vram_type":"GDDR7","memory_bus_bit":512,"cuda_cores":21760,"boost_clock_mhz":2407,"slot_width":2,"outputs":"3x DisplayPort 2.1b, 1x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"1x 16-pin (12V-2x6)","tdp_w":575,"recommended_psu_w":1000,"length_mm":304,"width_mm":137,"height_mm":40,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.nvidia.com/pt-br/geforce/graphics-cards/50-series/rtx-5090/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-asus-rog-astral-rtx-5090-32gb","name":"ASUS ROG Astral GeForce RTX 5090 32GB GDDR7 OC Edition","brand":"ASUS","model":"90YV0LW0-M0NA00","category":"gpu","description":"Placa de vídeo customizada ASUS ROG Astral com 4 ventoinhas e 32GB GDDR7.","image":"","specs":{"gpu_chip":"GB202","architecture":"Blackwell","vram_gb":32,"vram_type":"GDDR7","memory_bus_bit":512,"cuda_cores":21760,"slot_width":3.8,"outputs":"3x DisplayPort 2.1b, 2x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"1x 16-pin (12V-2x6)","tdp_w":600,"recommended_psu_w":1000,"length_mm":357.6,"width_mm":149.3,"height_mm":76,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://rog.asus.com/graphics-cards/graphics-cards/rog-astral/rog-astral-rtx5090-o32g-gaming/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-nvidia-rtx-5080-fe-16gb","name":"NVIDIA GeForce RTX 5080 Founders Edition 16GB","brand":"NVIDIA","model":"GeForce RTX 5080 Founders Edition","category":"gpu","description":"Placa de vídeo NVIDIA Blackwell com 16GB GDDR7 e barramento de 256 bits.","image":"","specs":{"gpu_chip":"GB203","architecture":"Blackwell","vram_gb":16,"vram_type":"GDDR7","memory_bus_bit":256,"cuda_cores":10752,"boost_clock_mhz":2617,"slot_width":2,"outputs":"3x DisplayPort 2.1b, 1x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"1x 16-pin (12V-2x6)","tdp_w":360,"recommended_psu_w":850,"length_mm":304,"width_mm":137,"height_mm":40,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.nvidia.com/pt-br/geforce/graphics-cards/50-series/rtx-5080/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-msi-rtx-5070-ti-gaming-trio-16gb","name":"MSI GeForce RTX 5070 Ti 16G GAMING TRIO OC","brand":"MSI","model":"GeForce RTX 5070 Ti 16G GAMING TRIO OC","category":"gpu","description":"Placa de vídeo MSI triple-fan com GPU Blackwell e 16GB GDDR7.","image":"","specs":{"gpu_chip":"GB203","architecture":"Blackwell","vram_gb":16,"vram_type":"GDDR7","memory_bus_bit":256,"cuda_cores":8960,"slot_width":2.5,"outputs":"3x DisplayPort 2.1b, 1x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"1x 16-pin (12V-2x6)","tdp_w":300,"recommended_psu_w":750,"length_mm":338,"width_mm":140,"height_mm":50,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.msi.com/Graphics-Card/GeForce-RTX-5070-Ti-16G-GAMING-TRIO-OC","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-nvidia-rtx-5070-fe-12gb","name":"NVIDIA GeForce RTX 5070 Founders Edition 12GB","brand":"NVIDIA","model":"GeForce RTX 5070 Founders Edition","category":"gpu","description":"Placa de vídeo NVIDIA Blackwell com 12GB GDDR7 e DLSS 4 Multi Frame Generation.","image":"","specs":{"gpu_chip":"GB205","architecture":"Blackwell","vram_gb":12,"vram_type":"GDDR7","memory_bus_bit":192,"cuda_cores":6144,"boost_clock_mhz":2512,"slot_width":2,"outputs":"3x DisplayPort 2.1b, 1x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"1x 16-pin (12V-2x6)","tdp_w":250,"recommended_psu_w":650,"length_mm":242,"width_mm":112,"height_mm":40,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.nvidia.com/pt-br/geforce/graphics-cards/50-series/rtx-5070-family/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-asus-tuf-rtx-4090-24gb","name":"ASUS TUF Gaming GeForce RTX 4090 24GB GDDR6X","brand":"ASUS","model":"90YV0IE1-M0NA00","category":"gpu","description":"Placa de vídeo NVIDIA Ada Lovelace com 24GB GDDR6X e refrigeração triple-fan.","image":"","specs":{"gpu_chip":"AD102","architecture":"Ada Lovelace","vram_gb":24,"vram_type":"GDDR6X","memory_bus_bit":384,"cuda_cores":16384,"boost_clock_mhz":2550,"slot_width":3.65,"outputs":"3x DisplayPort 1.4a, 2x HDMI 2.1a","interface":"PCIe 4.0 x16","power_connectors":"1x 16-pin (12VHPWR)","tdp_w":450,"recommended_psu_w":850,"length_mm":348.2,"width_mm":150,"height_mm":72.6,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.asus.com/motherboards-components/graphics-cards/tuf-gaming/tuf-rtx4090-24g-gaming/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-gigabyte-rtx-4080-super-windforce-16gb","name":"Gigabyte GeForce RTX 4080 SUPER WINDFORCE V2 16G","brand":"Gigabyte","model":"GV-N408SWF3V2-16GD","category":"gpu","description":"Placa de vídeo Ada Lovelace com 16GB GDDR6X e sistema Windforce.","image":"","specs":{"gpu_chip":"AD103","architecture":"Ada Lovelace","vram_gb":16,"vram_type":"GDDR6X","memory_bus_bit":256,"cuda_cores":10240,"boost_clock_mhz":2550,"slot_width":3,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1a","interface":"PCIe 4.0 x16","power_connectors":"1x 16-pin (12VHPWR)","tdp_w":320,"recommended_psu_w":850,"length_mm":330,"width_mm":136,"height_mm":58,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.gigabyte.com/Graphics-Card/GV-N408SWF3V2-16GD","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-msi-rtx-4070-super-ventus-2x-12gb","name":"MSI GeForce RTX 4070 SUPER 12G VENTUS 2X OC","brand":"MSI","model":"GeForce RTX 4070 SUPER 12G VENTUS 2X OC","category":"gpu","description":"Placa de vídeo compacta dual-fan com 12GB GDDR6X.","image":"","specs":{"gpu_chip":"AD104","architecture":"Ada Lovelace","vram_gb":12,"vram_type":"GDDR6X","memory_bus_bit":192,"cuda_cores":7168,"boost_clock_mhz":2505,"slot_width":2.2,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1a","interface":"PCIe 4.0 x16","power_connectors":"1x 16-pin (12VHPWR)","tdp_w":220,"recommended_psu_w":650,"length_mm":242,"width_mm":125,"height_mm":43,"pcie_8pin":0,"pcie_16pin":1,"site_oficial":"https://www.msi.com/Graphics-Card/GeForce-RTX-4070-SUPER-12G-VENTUS-2X-OC","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-asus-dual-rtx-4060-ti-8gb","name":"ASUS Dual GeForce RTX 4060 Ti OC Edition 8GB GDDR6","brand":"ASUS","model":"90YV0J40-M0NA00","category":"gpu","description":"Versão de 8GB GDDR6 da RTX 4060 Ti com duas ventoinhas Axial-tech.","image":"","specs":{"gpu_chip":"AD106","architecture":"Ada Lovelace","vram_gb":8,"vram_type":"GDDR6","memory_bus_bit":128,"cuda_cores":4352,"boost_clock_mhz":2595,"slot_width":2.5,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1a","interface":"PCIe 4.0 x8","power_connectors":"1x 8-pin PCIe","tdp_w":160,"recommended_psu_w":650,"length_mm":227.2,"width_mm":123.24,"height_mm":49.6,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4060ti-o8g/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-asus-dual-rtx-4060-ti-16gb","name":"ASUS Dual GeForce RTX 4060 Ti OC Edition 16GB GDDR6","brand":"ASUS","model":"90YV0J44-M0NA00","category":"gpu","description":"Versão de 16GB GDDR6 da RTX 4060 Ti para cargas pesadas de VRAM.","image":"","specs":{"gpu_chip":"AD106","architecture":"Ada Lovelace","vram_gb":16,"vram_type":"GDDR6","memory_bus_bit":128,"cuda_cores":4352,"boost_clock_mhz":2595,"slot_width":2.5,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1a","interface":"PCIe 4.0 x8","power_connectors":"1x 8-pin PCIe","tdp_w":165,"recommended_psu_w":650,"length_mm":227.2,"width_mm":123.24,"height_mm":49.6,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.asus.com/motherboards-components/graphics-cards/dual/dual-rtx4060ti-o16g/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-galax-rtx-4060-8gb","name":"GALAX GeForce RTX 4060 1-Click OC 2X 8GB GDDR6","brand":"GALAX","model":"46NSL8MD8LOC","category":"gpu","description":"Placa de vídeo 1080p Ada Lovelace com 8GB GDDR6 e baixo consumo.","image":"","specs":{"gpu_chip":"AD107","architecture":"Ada Lovelace","vram_gb":8,"vram_type":"GDDR6","memory_bus_bit":128,"cuda_cores":3072,"boost_clock_mhz":2475,"slot_width":2,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1a","interface":"PCIe 4.0 x8","power_connectors":"1x 8-pin PCIe","tdp_w":115,"recommended_psu_w":550,"length_mm":251,"width_mm":130,"height_mm":40,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.galax.com/en/graphics-card/40-series/4060-series/geforce-rtx-4060-1click-2x.html","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-msi-rtx-3060-ventus-2x-12gb","name":"MSI GeForce RTX 3060 VENTUS 2X 12G OC","brand":"MSI","model":"GeForce RTX 3060 VENTUS 2X 12G OC","category":"gpu","description":"Placa de vídeo Ampere de 12GB GDDR6 e barramento 192-bit.","image":"","specs":{"gpu_chip":"GA106","architecture":"Ampere","vram_gb":12,"vram_type":"GDDR6","memory_bus_bit":192,"cuda_cores":3584,"boost_clock_mhz":1807,"slot_width":2,"outputs":"3x DisplayPort 1.4a, 1x HDMI 2.1","interface":"PCIe 4.0 x16","power_connectors":"1x 8-pin PCIe","tdp_w":170,"recommended_psu_w":550,"length_mm":235,"width_mm":124,"height_mm":42,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.msi.com/Graphics-Card/GeForce-RTX-3060-VENTUS-2X-12G-OC","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-sapphire-pulse-rx-9070-xt-16gb","name":"Sapphire PULSE AMD Radeon RX 9070 XT 16GB GDDR6","brand":"Sapphire","model":"11348-03-20G","category":"gpu","description":"Placa de vídeo AMD RDNA 4 com 16GB GDDR6 e ray tracing aprimorado.","image":"","specs":{"gpu_chip":"Navi 48","architecture":"RDNA 4","vram_gb":16,"vram_type":"GDDR6","memory_bus_bit":256,"compute_units":64,"slot_width":3,"outputs":"2x DisplayPort 2.1a, 2x HDMI 2.1b","interface":"PCIe 5.0 x16","power_connectors":"2x 8-pin PCIe","tdp_w":304,"recommended_psu_w":750,"length_mm":320,"width_mm":120.25,"height_mm":61.6,"pcie_8pin":2,"pcie_16pin":0,"site_oficial":"https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9070-xt-16g-gddr6","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-sapphire-nitro-rx-7900-xtx-24gb","name":"Sapphire NITRO+ AMD Radeon RX 7900 XTX Vapor-X 24GB","brand":"Sapphire","model":"11322-01-40G","category":"gpu","description":"Placa de vídeo flagship RDNA 3 com 24GB GDDR6 e câmara de vapor.","image":"","specs":{"gpu_chip":"Navi 31","architecture":"RDNA 3","vram_gb":24,"vram_type":"GDDR6","memory_bus_bit":384,"compute_units":96,"boost_clock_mhz":2680,"slot_width":3.5,"outputs":"2x DisplayPort 2.1, 2x HDMI 2.1","interface":"PCIe 4.0 x16","power_connectors":"3x 8-pin PCIe","tdp_w":420,"recommended_psu_w":850,"length_mm":320,"width_mm":135.75,"height_mm":71.6,"pcie_8pin":3,"pcie_16pin":0,"site_oficial":"https://www.sapphiretech.com/en/consumer/nitro-radeon-rx-7900-xtx-vaporx-24g-gddr6","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-xfx-speedster-qick319-rx-7800-xt-16gb","name":"XFX Speedster QICK 319 Radeon RX 7800 XT Core Edition 16GB","brand":"XFX","model":"RX-78TQICKF9","category":"gpu","description":"Placa de vídeo 1440p RDNA 3 com 16GB GDDR6.","image":"","specs":{"gpu_chip":"Navi 32","architecture":"RDNA 3","vram_gb":16,"vram_type":"GDDR6","memory_bus_bit":256,"compute_units":60,"boost_clock_mhz":2430,"slot_width":2.5,"outputs":"3x DisplayPort 2.1, 1x HDMI 2.1","interface":"PCIe 4.0 x16","power_connectors":"2x 8-pin PCIe","tdp_w":263,"recommended_psu_w":700,"length_mm":335,"width_mm":130,"height_mm":52,"pcie_8pin":2,"pcie_16pin":0,"site_oficial":"https://www.xfxforce.com/shop/xfx-speedster-qick-319-radeon-tm-rx-7800-xt-core-edition","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-asrock-rx-6600-challenger-d-8gb","name":"ASRock AMD Radeon RX 6600 Challenger D 8GB GDDR6","brand":"ASRock","model":"90-GA2RZZ-00UANF","category":"gpu","description":"Placa de vídeo custo-benefício RDNA 2 com 8GB GDDR6.","image":"","specs":{"gpu_chip":"Navi 23","architecture":"RDNA 2","vram_gb":8,"vram_type":"GDDR6","memory_bus_bit":128,"compute_units":28,"boost_clock_mhz":2491,"slot_width":2,"outputs":"3x DisplayPort 1.4, 1x HDMI 2.1","interface":"PCIe 4.0 x8","power_connectors":"1x 8-pin PCIe","tdp_w":132,"recommended_psu_w":500,"length_mm":269,"width_mm":132,"height_mm":41,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.asrock.com/Graphics-Card/AMD/Radeon%20RX%206600%20Challenger%20D%208GB/","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-intel-arc-b580-le-12gb","name":"Intel Arc B580 Limited Edition 12GB GDDR6","brand":"Intel","model":"31P06HB0BA","category":"gpu","description":"Placa de vídeo Intel Battlemage Xe2 com 12GB GDDR6 e barramento 192-bit.","image":"","specs":{"gpu_chip":"BMG-G21","architecture":"Xe2-HPG (Battlemage)","vram_gb":12,"vram_type":"GDDR6","memory_bus_bit":192,"xe_cores":20,"boost_clock_mhz":2670,"slot_width":2,"outputs":"3x DisplayPort 2.1, 1x HDMI 2.1","interface":"PCIe 4.0 x8","power_connectors":"1x 8-pin PCIe","tdp_w":190,"recommended_psu_w":600,"length_mm":272,"width_mm":115,"height_mm":40,"pcie_8pin":1,"pcie_16pin":0,"site_oficial":"https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html","status":"atual","subcategoria":"Graphics Card"},"type":"real"},{"id":"gpu-intel-arc-a770-le-16gb","name":"Intel Arc A770 Limited Edition 16GB GDDR6","brand":"Intel","model":"21P01J00BA","category":"gpu","description":"Placa de vídeo Intel Alchemist Xe-HPG com 16GB GDDR6.","image":"","specs":{"gpu_chip":"ACM-G10","architecture":"Xe-HPG (Alchemist)","vram_gb":16,"vram_type":"GDDR6","memory_bus_bit":256,"xe_cores":32,"boost_clock_mhz":2100,"slot_width":2,"outputs":"3x DisplayPort 2.0, 1x HDMI 2.1","interface":"PCIe 4.0 x16","power_connectors":"1x 8-pin PCIe, 1x 6-pin PCIe","tdp_w":225,"recommended_psu_w":650,"length_mm":267,"width_mm":115,"height_mm":40,"pcie_8pin":2,"pcie_16pin":0,"site_oficial":"https://www.intel.com/content/www/us/en/products/sku/229151/intel-arc-a770-graphics-16gb/specifications.html","status":"descontinuado","subcategoria":"Graphics Card"},"type":"real"},{"id":"ram-corsair-vengeance-ddr5-32gb-6000-cl30","name":"Corsair VENGEANCE DDR5 32GB (2x16GB) 6000MT/s CL30","brand":"Corsair","model":"CMK32GX5M2B6000Z30","category":"ram","description":"Kit dual-channel DDR5 32GB otimizado para AMD EXPO e Intel XMP.","image":"","specs":{"generation":"DDR5","total_capacity_gb":32,"modules":2,"module_capacity_gb":16,"speed_mts":6000,"cas_latency":"CL30","timings":"30-36-36-76","voltage_v":1.4,"rgb":false,"memory_type":"DDR5","form_factor":"288-pin UDIMM","profiles":"AMD EXPO, Intel XMP 3.0","height_mm":35,"capacity_gb":32,"site_oficial":"https://www.corsair.com/br/pt/p/memory/cmk32gx5m2b6000z30/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-cl30-amd-expo-memory-kit-cmk32gx5m2b6000z30","status":"atual","subcategoria":"DDR5 Desktop Memory"},"type":"real"},{"id":"ram-gskill-trident-z5-neo-rgb-ddr5-64gb-6000-cl30","name":"G.Skill Trident Z5 Neo RGB 64GB (2x32GB) DDR5-6000 CL30","brand":"G.Skill","model":"F5-6000J3040G32GX2-TZ5NR","category":"ram","description":"Kit DDR5 64GB de alta capacidade com iluminação RGB e perfis AMD EXPO.","image":"","specs":{"generation":"DDR5","total_capacity_gb":64,"modules":2,"module_capacity_gb":32,"speed_mts":6000,"cas_latency":"CL30","timings":"30-40-40-96","voltage_v":1.4,"rgb":true,"memory_type":"DDR5","form_factor":"288-pin UDIMM","profiles":"AMD EXPO","height_mm":44,"capacity_gb":64,"site_oficial":"https://www.gskill.com/product/165/390/1665020865/F5-6000J3040G32GX2-TZ5NR","status":"atual","subcategoria":"DDR5 Desktop Memory"},"type":"real"},{"id":"ram-kingston-fury-beast-ddr5-16gb-5600-cl36","name":"Kingston FURY Beast 16GB (1x16GB) DDR5 5600MT/s CL36","brand":"Kingston","model":"KF556C36BBE-16","category":"ram","description":"Módulo único DDR5 16GB com dissipador de calor de perfil baixo.","image":"","specs":{"generation":"DDR5","total_capacity_gb":16,"modules":1,"module_capacity_gb":16,"speed_mts":5600,"cas_latency":"CL36","timings":"36-38-38","voltage_v":1.25,"rgb":false,"memory_type":"DDR5","form_factor":"288-pin UDIMM","profiles":"AMD EXPO, Intel XMP 3.0","height_mm":34.9,"capacity_gb":16,"site_oficial":"https://www.kingston.com/br/memory/gaming/kingston-fury-beast-ddr5-memory","status":"atual","subcategoria":"DDR5 Desktop Memory"},"type":"real"},{"id":"ram-corsair-vengeance-lpx-ddr4-16gb-3200-cl16","name":"Corsair VENGEANCE LPX 16GB (2x8GB) DDR4 3200MHz C16","brand":"Corsair","model":"CMK16GX4M2B3200C16","category":"ram","description":"Kit dual-channel DDR4 16GB de perfil baixo (31mm) para máxima compatibilidade com air coolers.","image":"","specs":{"generation":"DDR4","total_capacity_gb":16,"modules":2,"module_capacity_gb":8,"speed_mts":3200,"cas_latency":"CL16","timings":"16-18-18-36","voltage_v":1.35,"rgb":false,"memory_type":"DDR4","form_factor":"288-pin UDIMM","profiles":"Intel XMP 2.0","height_mm":31,"capacity_gb":16,"site_oficial":"https://www.corsair.com/br/pt/p/memory/cmk16gx4m2b3200c16/vengeancea-lpx-16gb-2-x-8gb-ddr4-dram-3200mhz-c16-memory-kit-black-cmk16gx4m2b3200c16","status":"atual","subcategoria":"DDR4 Desktop Memory"},"type":"real"},{"id":"ram-kingston-fury-beast-ddr4-32gb-3600-cl18","name":"Kingston FURY Beast 32GB (2x16GB) DDR4 3600MT/s CL18","brand":"Kingston","model":"KF436C18BBK2/32","category":"ram","description":"Kit dual-channel DDR4 32GB 3600MT/s.","image":"","specs":{"generation":"DDR4","total_capacity_gb":32,"modules":2,"module_capacity_gb":16,"speed_mts":3600,"cas_latency":"CL18","timings":"18-22-22","voltage_v":1.35,"rgb":false,"memory_type":"DDR4","form_factor":"288-pin UDIMM","profiles":"Intel XMP 2.0","height_mm":34.1,"capacity_gb":32,"site_oficial":"https://www.kingston.com/br/memory/gaming/kingston-fury-beast-ddr4-memory","status":"atual","subcategoria":"DDR4 Desktop Memory"},"type":"real"},{"id":"ram-hyperx-fury-ddr3-8gb-1600-cl10","name":"Kingston HyperX FURY 8GB (1x8GB) DDR3 1600MHz CL10","brand":"Kingston","model":"HX316C10FB/8","category":"ram","description":"Módulo DDR3 legado para plataformas Intel LGA1150/1155 e AMD AM3+.","image":"","specs":{"generation":"DDR3","total_capacity_gb":8,"modules":1,"module_capacity_gb":8,"speed_mts":1600,"cas_latency":"CL10","timings":"10-10-10","voltage_v":1.5,"rgb":false,"memory_type":"DDR3","form_factor":"240-pin UDIMM","profiles":"PnP","height_mm":32.8,"capacity_gb":8,"status":"legado","subcategoria":"DDR3 Desktop Memory"},"type":"real"},{"id":"ssd-crucial-t705-2tb-pcie5","name":"Crucial T705 2TB PCIe Gen5 NVMe M.2 SSD","brand":"Crucial","model":"CT2000T705SSD3","category":"ssd","description":"SSD M.2 2280 PCIe 5.0 x4 com velocidades sequenciais de até 14.500 MB/s.","image":"","specs":{"capacity_gb":2000,"form_factor":"M.2 2280","protocol":"NVMe 2.0","seq_read_mbs":14500,"seq_write_mbs":12700,"tbw":1200,"dram_cache":true,"heatsink_included":false,"slot_type":"M.2 M-Key (2280)","pcie_generation":"5.0","active_w":11.5,"length_mm":80,"width_mm":22,"height_mm":2.3,"barramento":"PCIe 5.0 x4","interface":"M.2","site_oficial":"https://www.crucial.com/ssd/t705/ct2000t705ssd3","status":"atual","subcategoria":"NVMe PCIe 5.0 SSD"},"type":"real"},{"id":"ssd-samsung-990-pro-2tb-pcie4","name":"Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 SSD","brand":"Samsung","model":"MZ-V9P2T0B/AM","category":"ssd","description":"SSD M.2 2280 PCIe 4.0 x4 com controlador Samsung Pascal e DRAM LPDDR4.","image":"","specs":{"capacity_gb":2000,"form_factor":"M.2 2280","protocol":"NVMe 2.0","seq_read_mbs":7450,"seq_write_mbs":6900,"tbw":1200,"dram_cache":true,"heatsink_included":false,"slot_type":"M.2 M-Key (2280)","pcie_generation":"4.0","active_w":5.5,"length_mm":80,"width_mm":22,"height_mm":2.3,"barramento":"PCIe 4.0 x4","interface":"M.2","site_oficial":"https://www.samsung.com/br/memory-storage/nvme-ssd/990-pro-2tb-nvme-pcie-gen-4-mz-v9p2t0bw/","status":"atual","subcategoria":"NVMe PCIe 4.0 SSD"},"type":"real"},{"id":"ssd-wd-black-sn850x-1tb-pcie4","name":"WD_BLACK SN850X 1TB NVMe M.2 SSD","brand":"Western Digital","model":"WDS100T2X0E","category":"ssd","description":"SSD gamer PCIe 4.0 x4 com leitura de até 7.300 MB/s.","image":"","specs":{"capacity_gb":1000,"form_factor":"M.2 2280","protocol":"NVMe 1.4","seq_read_mbs":7300,"seq_write_mbs":6300,"tbw":600,"dram_cache":true,"heatsink_included":false,"slot_type":"M.2 M-Key (2280)","pcie_generation":"4.0","length_mm":80,"width_mm":22,"height_mm":2.38,"barramento":"PCIe 4.0 x4","interface":"M.2","site_oficial":"https://www.westerndigital.com/pt-br/products/internal-drives/wd-black-sn850x-nvme-ssd","status":"atual","subcategoria":"NVMe PCIe 4.0 SSD"},"type":"real"},{"id":"ssd-snv2s-1000g","name":"Kingston NV2 1TB M.2 2280 NVMe PCIe 4.0 SSD","brand":"Kingston","model":"SNV2S/1000G","category":"ssd","description":"SSD NVMe M.2 2280 DRAM-less PCIe 4.0 x4 de entrada.","image":"","specs":{"capacity_gb":1000,"interface":"M.2","protocol":"NVMe 1.4","pcie_generation":"4.0","pcie_lanes":4,"read_mbps":3500,"write_mbps":2100,"form_factor":"M.2 2280","seq_read_mbs":3500,"seq_write_mbs":2100,"tbw":320,"dram_cache":false,"heatsink_included":false,"slot_type":"M.2 M-Key (2280)","length_mm":80,"width_mm":22,"height_mm":2.2,"barramento":"PCIe 4.0 x4","site_oficial":"https://www.kingston.com/br/ssd/nv2-nvme-pcie-ssd","status":"atual","subcategoria":"NVMe PCIe 4.0 SSD"},"type":"real"},{"id":"ssd-samsung-970-evo-plus-1tb-pcie3","name":"Samsung 970 EVO Plus 1TB PCIe 3.0 NVMe M.2 SSD","brand":"Samsung","model":"MZ-V7S1T0B/AM","category":"ssd","description":"SSD NVMe PCIe 3.0 x4 com memória V-NAND e cache DRAM.","image":"","specs":{"capacity_gb":1000,"form_factor":"M.2 2280","protocol":"NVMe 1.3","seq_read_mbs":3500,"seq_write_mbs":3300,"tbw":600,"dram_cache":true,"heatsink_included":false,"slot_type":"M.2 M-Key (2280)","pcie_generation":"3.0","active_w":6,"length_mm":80.15,"width_mm":22.15,"height_mm":2.38,"barramento":"PCIe 3.0 x4","interface":"M.2","site_oficial":"https://www.samsung.com/us/computing/memory-storage/solid-state-drives/ssd-970-evo-plus-nvme-m-2-1tb-mz-v7s1t0b-am/","status":"atual","subcategoria":"NVMe PCIe 3.0 SSD"},"type":"real"},{"id":"ssd-kingston-a400-480gb-sata","name":"Kingston A400 480GB 2.5\" SATA III SSD","brand":"Kingston","model":"SA400S37/480G","category":"ssd","description":"SSD SATA III de 2.5 polegadas e 7mm de espessura.","image":"","specs":{"capacity_gb":480,"form_factor":"2.5 inch","protocol":"AHCI","seq_read_mbs":500,"seq_write_mbs":450,"tbw":160,"dram_cache":false,"bay_size":"2.5 inch","power_connector":"SATA Power","active_w":1.535,"length_mm":100,"width_mm":69.9,"height_mm":7,"barramento":"SATA III 6Gbps","interface":"SATA","site_oficial":"https://www.kingston.com/br/ssd/a400-solid-state-drive","status":"atual","subcategoria":"SATA 2.5 SSD"},"type":"real"},{"id":"hdd-seagate-barracuda-2tb-st2000dm008","name":"Seagate BarraCuda 2TB 3.5\" SATA 6Gb/s 7200RPM","brand":"Seagate","model":"ST2000DM008","category":"storage","description":"Disco rígido interno de 3.5 polegadas, 7200 RPM e 256MB de cache.","image":"","specs":{"capacity_gb":2000,"form_factor":"3.5 inch","rpm":7200,"cache_mb":256,"recording_tech":"SMR","bay_size":"3.5 inch","power_connector":"SATA Power","active_w":5.1,"length_mm":146.99,"width_mm":101.85,"height_mm":20.2,"barramento":"SATA III 6Gbps","interface":"SATA","site_oficial":"https://www.seagate.com/br/pt/products/hard-drives/barracuda-hard-drive/","status":"atual","subcategoria":"3.5 Desktop HDD"},"type":"real"},{"id":"hdd-wd-blue-1tb-wd10ezex","name":"WD Blue 1TB 3.5\" SATA 6Gb/s 7200RPM","brand":"Western Digital","model":"WD10EZEX","category":"storage","description":"Disco rígido CMR de 3.5 polegadas e 7200 RPM com 64MB de cache.","image":"","specs":{"capacity_gb":1000,"form_factor":"3.5 inch","rpm":7200,"cache_mb":64,"recording_tech":"CMR","bay_size":"3.5 inch","power_connector":"SATA Power","active_w":6.8,"length_mm":147,"width_mm":101.6,"height_mm":26.1,"barramento":"SATA III 6Gbps","interface":"SATA","site_oficial":"https://www.westerndigital.com/pt-br/products/internal-drives/wd-blue-desktop-sata-hdd","status":"atual","subcategoria":"3.5 Desktop HDD"},"type":"real"},{"id":"psu-corsair-rm1000x-shift-atx31","name":"Corsair RM1000x SHIFT 1000W 80 PLUS Gold Full Modular ATX 3.1","brand":"Corsair","model":"CP-9020253-BR","category":"psu","description":"Fonte ATX 3.1 totalmente modular de 1000W com conectores modulares na lateral.","image":"","specs":{"wattage_w":1000,"efficiency":"80 PLUS Gold","modularity":"Full Modular (Side Interface)","form_factor":"ATX","atx_standard":"ATX 3.1","pcie_standard":"PCIe 5.1","fan_size_mm":140,"connectors":"atx_24pin: 1; eps_8pin: 2; pcie_12v_2x6_16pin: 1; pcie_8pin: 7; sata: 16","case_note":"Requer folga lateral mínima de 30mm entre a fonte e o painel lateral do gabinete","max_output_w":1000,"length_mm":180,"width_mm":150,"height_mm":86,"watts":1000,"pcie_8pin":7,"pcie_16pin":1,"sata_connectors":16,"site_oficial":"https://www.corsair.com/br/pt/p/psu/cp-9020253-na/rm1000x-shift-80-plus-gold-fully-modular-atx-power-supply-cp-9020253-na","status":"atual","subcategoria":"ATX Modular PSU"},"type":"real"},{"id":"psu-msi-mag-a850gl-pcie5","name":"MSI MAG A850GL PCIE5 850W 80 PLUS Gold Full Modular","brand":"MSI","model":"MAG A850GL PCIE5","category":"psu","description":"Fonte compacta de 140mm de comprimento compatível com ATX 3.0 / PCIe 5.0 e cabo nativo 16 pinos.","image":"","specs":{"wattage_w":850,"efficiency":"80 PLUS Gold","modularity":"Full Modular","form_factor":"ATX","atx_standard":"ATX 3.0","pcie_standard":"PCIe 5.0","fan_size_mm":120,"connectors":"atx_24pin: 1; eps_8pin: 2; pcie_16pin: 1; pcie_8pin: 4; sata: 8","max_output_w":850,"length_mm":140,"width_mm":150,"height_mm":86,"watts":850,"pcie_8pin":4,"pcie_16pin":1,"sata_connectors":8,"site_oficial":"https://www.msi.com/Power-Supply/MAG-A850GL-PCIE5","status":"atual","subcategoria":"ATX Modular PSU"},"type":"real"},{"id":"psu-mag-a650bn","name":"MSI MAG A650BN 650W 80 PLUS Bronze","brand":"MSI","model":"MAG A650BN","category":"psu","description":"Fonte ATX de 650W com certificação 80 PLUS Bronze e design DC-to-DC.","image":"","specs":{"watts":650,"efficiency":"80 PLUS Bronze","form_factor":"ATX","pcie_8pin":2,"pcie_16pin":0,"sata_connectors":5,"wattage_w":650,"modularity":"Non-Modular","fan_size_mm":120,"connectors":"atx_24pin: 1; eps_8pin: 1; pcie_8pin: 2; sata: 5","max_output_w":650,"length_mm":140,"width_mm":150,"height_mm":86,"site_oficial":"https://www.msi.com/Power-Supply/MAG-A650BN","status":"atual","subcategoria":"ATX Non-Modular PSU"},"type":"real"},{"id":"psu-corsair-sf850-sfx-atx31","name":"Corsair SF850 (2024) 850W 80 PLUS Platinum Full Modular SFX ATX 3.1","brand":"Corsair","model":"CP-9020256-NA","category":"psu","description":"Fonte SFX compacta de 850W 80 PLUS Platinum para gabinetes Mini-ITX.","image":"","specs":{"wattage_w":850,"efficiency":"80 PLUS Platinum","modularity":"Full Modular","form_factor":"SFX","atx_standard":"ATX 3.1","pcie_standard":"PCIe 5.1","fan_size_mm":92,"connectors":"atx_24pin: 1; eps_8pin: 2; pcie_12v_2x6_16pin: 1; pcie_8pin: 3; sata: 8","max_output_w":850,"length_mm":100,"width_mm":125,"height_mm":63.5,"watts":850,"pcie_8pin":3,"pcie_16pin":1,"sata_connectors":8,"site_oficial":"https://www.corsair.com/br/pt/p/psu/cp-9020256-na/sf-series-sf850-fully-modular-80-plus-platinum-sfx-power-supply-cp-9020256-na","status":"atual","subcategoria":"SFX Modular PSU"},"type":"real"},{"id":"case-lian-li-o11-dynamic-evo","name":"Lian Li O11 Dynamic EVO","brand":"Lian Li","model":"O11DEX","category":"case","description":"Gabinete dual-chamber com painéis de vidro temperado frontal e lateral e modo reversível.","image":"","specs":{"form_factor":"Mid-Tower","side_panel":"Tempered Glass","expansion_slots":8,"drive_bays_35":4,"drive_bays_25":6,"included_fans":0,"motherboard_form_factors":"E-ATX (até 280mm), ATX, Micro-ATX, Mini-ITX","max_gpu_length_mm":426,"max_cpu_cooler_height_mm":167,"max_psu_length_mm":220,"psu_form_factors":"ATX","radiator_support_mm":"top: 240, 280, 360; side: 240, 280, 360; bottom: 240, 280, 360","length_mm":465,"width_mm":285,"height_mm":459,"form_factors":"E-ATX,ATX,Micro-ATX,Mini-ITX","max_gpu_mm":426,"max_cooler_mm":167,"site_oficial":"https://lian-li.com/product/o11-dynamic-evo/","status":"atual","subcategoria":"Mid-Tower ATX Case"},"type":"real"},{"id":"case-corsair-4000d-airflow","name":"Corsair 4000D AIRFLOW Tempered Glass Mid-Tower","brand":"Corsair","model":"CC-9011200-WW","category":"case","description":"Gabinete Mid-Tower ATX de alto fluxo de ar com painel frontal perfurado.","image":"","specs":{"form_factors":"E-ATX,ATX,Micro-ATX,Mini-ITX","max_gpu_mm":360,"max_cooler_mm":170,"form_factor":"Mid-Tower","side_panel":"Tempered Glass","expansion_slots":7,"drive_bays_35":2,"drive_bays_25":2,"included_fans":2,"motherboard_form_factors":"E-ATX (até 277mm), ATX, Micro-ATX, Mini-ITX","max_gpu_length_mm":360,"max_cpu_cooler_height_mm":170,"max_psu_length_mm":180,"psu_form_factors":"ATX","radiator_support_mm":"front: 240, 280, 360; top: 240, 280; rear: 120","length_mm":453,"width_mm":230,"height_mm":466,"site_oficial":"https://www.corsair.com/br/pt/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww","status":"atual","subcategoria":"Mid-Tower ATX Case"},"type":"real"},{"id":"case-asus-prime-ap201-matx","name":"ASUS Prime AP201 MicroATX Case","brand":"ASUS","model":"90DC00G0-B39000","category":"case","description":"Gabinete Micro-ATX compacto de 33 litros com painéis mesh e suporte a radiador de 360mm.","image":"","specs":{"form_factor":"Mini-Tower / Micro-ATX","volume_l":33,"side_panel":"Steel Mesh","expansion_slots":4,"drive_bays_35":3,"drive_bays_25":1,"included_fans":1,"motherboard_form_factors":"Micro-ATX, Mini-ITX","max_gpu_length_mm":338,"max_cpu_cooler_height_mm":170,"max_psu_length_mm":180,"psu_form_factors":"ATX, SFX","radiator_support_mm":"top: 240, 280, 360; rear: 120","length_mm":460,"width_mm":205,"height_mm":350,"form_factors":"Micro-ATX,Mini-ITX","max_gpu_mm":338,"max_cooler_mm":170,"site_oficial":"https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/","status":"atual","subcategoria":"Micro-ATX Case"},"type":"real"},{"id":"case-cooler-master-nr200p-itx","name":"Cooler Master MasterBox NR200P","brand":"Cooler Master","model":"MCB-NR200P-KGNN-S00","category":"case","description":"Gabinete SFF Mini-ITX de 18.25 litros com suporte a GPUs triple-slot.","image":"","specs":{"form_factor":"Mini-ITX","volume_l":18.25,"side_panel":"Tempered Glass + Vented Steel","expansion_slots":3,"drive_bays_35":1,"drive_bays_25":2,"included_fans":2,"motherboard_form_factors":"Mini-ITX, Mini-DTX","max_gpu_length_mm":330,"max_cpu_cooler_height_mm":155,"max_psu_length_mm":130,"psu_form_factors":"SFX, SFX-L","radiator_support_mm":"side: 240, 280; bottom: 240","length_mm":376,"width_mm":185,"height_mm":292,"form_factors":"Mini-ITX,Mini-DTX","max_gpu_mm":330,"max_cooler_mm":155,"site_oficial":"https://www.coolermaster.com/en-global/products/masterbox-nr200p/","status":"atual","subcategoria":"Mini-ITX Case"},"type":"real"},{"id":"cooler-noctua-nh-d15-g2","name":"Noctua NH-D15 G2","brand":"Noctua","model":"NH-D15 G2","category":"cooler","description":"Air cooler dual-tower de 8 heatpipes com duas ventoinhas NF-A14x25r G2 PWM.","image":"","specs":{"design":"Dual-Tower","heatpipes":8,"fans":"2x NF-A14x25r G2 PWM (140mm)","max_rpm":1500,"max_noise_dba":24.8,"sockets":"AM5,AM4,LGA1851,LGA1700,LGA1200,LGA1151","height_mm":168,"length_mm":152,"width_mm":150,"site_oficial":"https://noctua.at/en/nh-d15-g2","status":"atual","subcategoria":"Dual-Tower Air Cooler"},"type":"real"},{"id":"cooler-thermalright-peerless-assassin-120-se","name":"Thermalright Peerless Assassin 120 SE","brand":"Thermalright","model":"Peerless Assassin 120 SE","category":"cooler","description":"Air cooler dual-tower com 6 heatpipes e duas ventoinhas TL-C12C PWM de 120mm.","image":"","specs":{"design":"Dual-Tower","heatpipes":6,"fans":"2x TL-C12C PWM (120mm)","max_rpm":1550,"max_noise_dba":25.6,"sockets":"AM5,AM4,LGA1851,LGA1700,LGA1200,LGA1151","height_mm":155,"length_mm":125,"width_mm":135,"site_oficial":"https://www.thermalright.com/product/peerless-assassin-120-se/","status":"atual","subcategoria":"Dual-Tower Air Cooler"},"type":"real"},{"id":"cooler-deepcool-ak400","name":"DeepCool AK400","brand":"DeepCool","model":"R-AK400-BKNNMN-G-1","category":"cooler","description":"Air cooler single-tower compacto com 4 heatpipes e ventoinha FK120 PWM.","image":"","specs":{"sockets":"AM5,AM4,LGA1851,LGA1700,LGA1200,LGA1151","height_mm":155,"design":"Single-Tower","heatpipes":4,"fans":"1x FK120 PWM (120mm)","max_rpm":1850,"max_noise_dba":29,"length_mm":127,"width_mm":97,"site_oficial":"https://www.deepcool.com/products/Cooling/cpuaircoolers/AK400-Performance-CPU-Cooler-1700-AM5/2021/15222.shtml","status":"atual","subcategoria":"Single-Tower Air Cooler"},"type":"real"},{"id":"aio-arctic-liquid-freezer-iii-360","name":"ARCTIC Liquid Freezer III 360","brand":"ARCTIC","model":"ACFRE00136A","category":"cooler","description":"Water cooler AIO de 360mm com radiador espesso de 38mm, ventoinha VRM no bloco e contact frame Intel.","image":"","specs":{"radiator_size_mm":360,"radiator_thickness_mm":38,"fans":"3x ARCTIC P12 PWM PST (120mm)","vrm_fan":true,"sockets":"AM5,AM4,LGA1851,LGA1700","radiator_mm":360,"case_note":"Radiador de 38mm + ventoinha 25mm = 63mm de espessura total","radiator_length_mm":398,"radiator_width_mm":120,"radiator_height_mm":38,"site_oficial":"https://www.arctic.de/en/Liquid-Freezer-III-360/ACFRE00136A","status":"atual","subcategoria":"360mm AIO Liquid Cooler"},"type":"real"},{"id":"aio-corsair-icue-link-titan-360-rx-rgb","name":"Corsair iCUE LINK TITAN 360 RX RGB AIO Liquid CPU Cooler","brand":"Corsair","model":"CW-9061018-WW","category":"cooler","description":"Water cooler AIO de 360mm com bomba FlowDrive e ventoinhas magnéticas RX120 RGB.","image":"","specs":{"radiator_size_mm":360,"radiator_thickness_mm":27,"fans":"3x iCUE LINK RX120 RGB (120mm)","sockets":"AM5,AM4,LGA1851,LGA1700","radiator_mm":360,"radiator_length_mm":396,"radiator_width_mm":120,"radiator_height_mm":27,"site_oficial":"https://www.corsair.com/br/pt/p/cpu-coolers/cw-9061018-ww/icue-link-titan-360-rx-rgb-aio-liquid-cpu-cooler-cw-9061018-ww","status":"atual","subcategoria":"360mm AIO Liquid Cooler"},"type":"real"},{"id":"aio-nzxt-kraken-240","name":"NZXT Kraken 240","brand":"NZXT","model":"RL-KN240-B1","category":"cooler","description":"Water cooler AIO de 240mm com tela LCD quadrada de 1.54 polegadas na bomba.","image":"","specs":{"radiator_size_mm":240,"radiator_thickness_mm":27,"fans":"2x NZXT F120P (120mm)","pump_display":"1.54\" LCD","sockets":"AM5,AM4,LGA1851,LGA1700,LGA1200,LGA1151","radiator_mm":240,"radiator_length_mm":275,"radiator_width_mm":123,"radiator_height_mm":30,"site_oficial":"https://nzxt.com/product/kraken-240","status":"atual","subcategoria":"240mm AIO Liquid Cooler"},"type":"real"},{"id":"fan-noctua-nf-a12x25-pwm","name":"Noctua NF-A12x25 PWM","brand":"Noctua","model":"NF-A12x25 PWM","category":"fan","description":"Ventoinha PWM de 120mm fabricada em polímero Sterrox para radiadores e gabinetes.","image":"","specs":{"size_mm":120,"thickness_mm":25,"max_rpm":2000,"airflow_cfm":60.09,"static_pressure_mmh2o":2.34,"noise_dba":22.6,"connector":"4-pin PWM","mount_size_mm":120,"header":"4-pin PWM","max_w":1.68,"length_mm":120,"width_mm":120,"height_mm":25,"site_oficial":"https://noctua.at/en/nf-a12x25-pwm","status":"atual","subcategoria":"Case/Radiator Fan"},"type":"real"},{"id":"fan-lian-li-uni-fan-sl-inf-120-3pack","name":"Lian Li UNI FAN SL-INFINITY 120 RGB 3-Pack com Controladora","brand":"Lian Li","model":"UF-SLIN120-3B","category":"fan","description":"Kit com 3 ventoinhas daisy-chain de 120mm com espelho infinito e controladora L-Connect 3.","image":"","specs":{"size_mm":120,"thickness_mm":25,"quantity":3,"max_rpm":2100,"airflow_cfm":61.3,"static_pressure_mmh2o":2.66,"noise_dba":29,"controller_included":true,"mount_size_mm":120,"motherboard_headers":"USB 2.0 9-pin, 5V 3-pin ARGB, 4-pin PWM","power_connector":"SATA Power","length_mm":120,"width_mm":122.1,"height_mm":25,"site_oficial":"https://lian-li.com/product/uni-fan-sl-infinity/","status":"atual","subcategoria":"Case Fan + Controller"},"type":"real"},{"id":"ctrl-corsair-commander-core-xt","name":"Corsair iCUE COMMANDER CORE XT Smart RGB Lighting and Fan Speed Controller","brand":"Corsair","model":"CL-9011112-WW","category":"fan","description":"Controladora dedicada para até 6 ventoinhas PWM, 6 dispositivos RGB e 2 sensores de temperatura.","image":"","specs":{"pwm_channels":6,"rgb_channels":6,"temp_sensors":2,"motherboard_headers":"USB 2.0 9-pin","power_connector":"SATA Power","length_mm":100,"width_mm":66,"height_mm":18,"site_oficial":"https://www.corsair.com/br/pt/p/custom-liquid-cooling/cl-9011112-ww/corsair-icue-commander-core-xt-smart-rgb-lighting-and-fan-speed-controller-cl-9011112-ww","status":"atual","subcategoria":"Fan & RGB Controller"},"type":"real"},{"id":"cap-elgato-4k-pro-pcie","name":"Elgato Game Capture 4K Pro","brand":"Elgato","model":"10GBK9901","category":"peripheral","description":"Placa de captura interna PCIe 2.0 x4 com passthrough 8K60 HDR10 / 4K240 e captura 4K60 HDR10.","image":"","specs":{"interface":"PCIe 2.0 x4","max_passthrough":"8K60 HDR10 / 4K240 / 1440p240 / 1080p360","max_capture":"4K60 HDR10","vrr_support":true,"hdmi_version":"HDMI 2.1","slot":"PCIe x4 / x8 / x16","os":"Windows 10/11 64-bit","length_mm":176,"width_mm":121,"height_mm":22,"site_oficial":"https://www.elgato.com/us/en/p/game-capture-4k-pro","status":"atual","subcategoria":"Internal PCIe Capture Card"},"type":"real"},{"id":"cap-elgato-hd60-x-usb","name":"Elgato HD60 X","brand":"Elgato","model":"10GBE9901","category":"peripheral","description":"Placa de captura externa USB 3.0 com suporte VRR e captura 4K30 ou 1080p60 HDR10.","image":"","specs":{"interface":"USB 3.0 Type-C","max_passthrough":"4K60 HDR10 / 1440p120 / 1080p240","max_capture":"4K30 / 1080p60 HDR10","vrr_support":true,"connection":"USB 3.0","os":"Windows 10/11, macOS, iPadOS","length_mm":112,"width_mm":72,"height_mm":18,"site_oficial":"https://www.elgato.com/us/en/p/game-capture-hd60-x","status":"atual","subcategoria":"External USB Capture Card"},"type":"real"},{"id":"cap-avermedia-live-gamer-4k-21","name":"AVerMedia Live Gamer 4K 2.1 (GC575)","brand":"AVerMedia","model":"GC575","category":"peripheral","description":"Placa de captura interna PCIe Gen3 x4 com HDMI 2.1 e passthrough até 4K144.","image":"","specs":{"interface":"PCIe Gen3 x4","max_passthrough":"4K144 / 1440p240 / 1080p360","max_capture":"4K60","vrr_support":true,"hdmi_version":"HDMI 2.1","slot":"PCIe x4 / x8 / x16","os":"Windows 10/11 64-bit","length_mm":151,"width_mm":121,"height_mm":21.5,"site_oficial":"https://www.avermedia.com/product-detail/GC575","status":"atual","subcategoria":"Internal PCIe Capture Card"},"type":"real"},{"id":"snd-creative-sound-blaster-ae-5-plus","name":"Creative Sound BlasterX AE-5 Plus","brand":"Creative","model":"70SB174000003","category":"peripheral","description":"Placa de som interna PCIe x1 com DAC ESS SABRE32 Ultra (32-bit/384kHz) e amplificador discreto Xamp.","image":"","specs":{"interface":"PCIe x1","dac":"ESS ES9016K2M SABRE32 Ultra","max_resolution":"32-bit / 384 kHz","snr_db":122,"headphone_impedance_ohm":"16 to 600","channels":"5.1 Discrete / 7.1 Virtual","dolby_dts_encoding":true,"slot":"PCIe x1 / x4 / x8 / x16","os":"Windows 10/11","length_mm":145,"width_mm":128,"height_mm":20,"site_oficial":"https://us.creative.com/p/sound-blaster/sound-blasterx-ae-5-plus","status":"atual","subcategoria":"Internal PCIe Sound Card"},"type":"real"},{"id":"snd-creative-sound-blaster-g6","name":"Creative Sound BlasterX G6","brand":"Creative","model":"70SB177000000","category":"peripheral","description":"DAC e amplificador externo USB 7.1 com 130dB DNR e saída óptica.","image":"","specs":{"interface":"Micro-USB","max_resolution":"32-bit / 384 kHz","dnr_db":130,"headphone_impedance_ohm":"16 to 600","connection":"USB","platforms":"PC, PS4, PS5, Xbox (Optical), Nintendo Switch","length_mm":111,"width_mm":70,"height_mm":24,"site_oficial":"https://us.creative.com/p/sound-blaster/sound-blasterx-g6","status":"atual","subcategoria":"External USB DAC/Amp"},"type":"real"},{"id":"exp-asus-hyper-m2-x16-gen5","name":"ASUS Hyper M.2 x16 Gen5 Card","brand":"ASUS","model":"90MC0C40-M0EAY0","category":"peripheral","description":"Placa de expansão PCIe 5.0 x16 que comporta até 4 SSDs NVMe M.2 2242/2260/2280/22110.","image":"","specs":{"interface":"PCIe 5.0 x16","m2_slots":4,"supported_m2_sizes":"2242, 2260, 2280, 22110","active_cooling":true,"slot":"PCIe x16","requirement":"Requer suporte a bifurcação PCIe (x4/x4/x4/x4) na BIOS da placa-mãe","power_connector":"1x 6-pin PCIe","length_mm":270,"width_mm":122,"height_mm":15,"site_oficial":"https://www.asus.com/motherboards-components/motherboards/accessories/hyper-m-2-x16-gen5-card/","status":"atual","subcategoria":"M.2 PCIe Expansion Card"},"type":"real"},{"id":"exp-tp-link-archer-txe75e","name":"TP-Link Archer TXE75E AXE5400 Wi-Fi 6E Bluetooth 5.3 PCIe Adapter","brand":"TP-Link","model":"Archer TXE75E","category":"peripheral","description":"Adaptador PCIe x1 Wi-Fi 6E Tri-Band (6GHz/5GHz/2.4GHz) e Bluetooth 5.3 com base magnética.","image":"","specs":{"interface":"PCIe x1","wifi_standard":"Wi-Fi 6E (802.11ax)","bluetooth_version":"5.3","bands":"2.4 GHz, 5 GHz, 6 GHz","slot":"PCIe x1 / x4 / x8 / x16","bluetooth_header":"USB 2.0 9-pin interno","length_mm":95.2,"width_mm":120.8,"height_mm":21.5,"site_oficial":"https://www.tp-link.com/br/home-networking/pci-adapter/archer-txe75e/","status":"atual","subcategoria":"PCIe Wi-Fi 6E & Bluetooth Adapter"},"type":"real"},{"id":"exp-nzxt-internal-usb-hub-gen3","name":"NZXT Internal USB Hub (Gen 3)","brand":"NZXT","model":"AC-IUSBH-M3","category":"peripheral","description":"Expansor interno de 4 portas USB 2.0 alimentado via SATA para controladoras RGB, AIOs e acessórios.","image":"","specs":{"internal_usb2_headers":4,"mounting":"Magnetic + 3M Dual Lock","motherboard_header":"1x USB 2.0 9-pin","power_connector":"SATA Power","length_mm":105,"width_mm":41,"height_mm":14,"site_oficial":"https://nzxt.com/product/internal-usb-hub-gen-3","status":"atual","subcategoria":"Internal USB 2.0 Hub"},"type":"real"},{"id":"mon-asus-rog-swift-pg32ucdm","name":"ASUS ROG Swift OLED PG32UCDM 31.5\" 4K 240Hz","brand":"ASUS","model":"90LM09T0-B01370","category":"monitor","description":"Monitor gamer QD-OLED de 31.5 polegadas 3840x2160, 240Hz, 0.03ms com KVM e USB-C 90W.","image":"","specs":{"screen_size_inch":31.5,"panel_type":"QD-OLED","resolution":"3840x2160","aspect_ratio":"16:9","refresh_rate_hz":240,"response_time_ms":0.03,"adaptive_sync":"G-SYNC Compatible, FreeSync Premium Pro","inputs":"1x DisplayPort 1.4 DSC, 2x HDMI 2.1, 1x USB-C (DP Alt Mode + 90W PD)","vesa_mount":"100x100 mm","typical_w":42,"width_mm":718,"height_mm":579,"depth_mm":274,"site_oficial":"https://rog.asus.com/monitors/27-to-31-5-inches/rog-swift-oled-pg32ucdm/","status":"atual","subcategoria":"4K QD-OLED Gaming Monitor"},"type":"real"},{"id":"mon-alienware-aw2725df","name":"Alienware 27 360Hz QD-OLED Gaming Monitor AW2725DF","brand":"Dell / Alienware","model":"210-BLJD","category":"monitor","description":"Monitor competitivo QD-OLED de 26.7 polegadas 2560x1440 e 360Hz.","image":"","specs":{"screen_size_inch":26.7,"panel_type":"QD-OLED","resolution":"2560x1440","aspect_ratio":"16:9","refresh_rate_hz":360,"response_time_ms":0.03,"adaptive_sync":"FreeSync Premium Pro, VESA AdaptiveSync","inputs":"2x DisplayPort 1.4, 1x HDMI 2.1","vesa_mount":"100x100 mm","typical_w":32.5,"width_mm":609.11,"height_mm":516.2,"depth_mm":243.69,"site_oficial":"https://www.dell.com/pt-br/shop/monitor-gamer-alienware-qd-oled-de-27-aw2725df/apd/210-bljd/monitores-e-acess%C3%B3rios","status":"atual","subcategoria":"1440p 360Hz QD-OLED Monitor"},"type":"real"},{"id":"mon-lg-ultragear-27gs85q-b","name":"LG UltraGear 27GS85Q-B 27\" QHD Nano IPS 180Hz","brand":"LG","model":"27GS85Q-B.AWZM","category":"monitor","description":"Monitor QHD 2560x1440 Nano IPS de 27 polegadas com 180Hz (200Hz OC) e 1ms GtG.","image":"","specs":{"screen_size_inch":27,"panel_type":"Nano IPS","resolution":"2560x1440","aspect_ratio":"16:9","refresh_rate_hz":180,"response_time_ms":1,"adaptive_sync":"G-SYNC Compatible, AMD FreeSync","inputs":"1x DisplayPort 1.4, 2x HDMI 2.0","vesa_mount":"100x100 mm","width_mm":613.5,"height_mm":577.7,"depth_mm":253.7,"site_oficial":"https://www.lg.com/br/monitores/monitores-gamer/27gs85q-b/","status":"atual","subcategoria":"1440p IPS Gaming Monitor"},"type":"real"},{"id":"kb-wooting-60he-plus","name":"Wooting 60HE+","brand":"Wooting","model":"60HE+","category":"keyboard","description":"Teclado magnético analógico 60% com switches Lekker Hall Effect, Rapid Trigger e ajuste de atuação de 0.1mm a 4.0mm.","image":"","specs":{"form_factor":"60%","switch_type":"Lekker Linear60 (Hall Effect Magnetic)","rapid_trigger":true,"polling_rate_hz":1000,"hot_swappable":true,"connectivity":"Wired USB-C","connection":"USB-C to USB-A","os":"Windows, macOS, Linux","length_mm":302,"width_mm":116,"height_mm":38,"site_oficial":"https://wooting.io/wooting-60he","status":"atual","subcategoria":"60% Hall Effect Gaming Keyboard"},"type":"real"},{"id":"kb-logitech-g-pro-x-tkl-lightspeed","name":"Logitech G PRO X TKL LIGHTSPEED","brand":"Logitech G","model":"920-012126","category":"keyboard","description":"Teclado mecânico sem fio Tenkeyless (80%) desenvolvido para esports com tecnologia LIGHTSPEED.","image":"","specs":{"form_factor":"TKL (80%)","switch_type":"GX Tactile / Linear","polling_rate_hz":1000,"connectivity":"LIGHTSPEED 2.4GHz, Bluetooth, Wired USB-C","connection":"USB-A Receiver / Bluetooth / USB-C","os":"Windows, macOS","length_mm":352,"width_mm":150,"height_mm":34,"site_oficial":"https://www.logitechg.com/pt-br/products/gaming-keyboards/pro-x-tkl-wireless-keyboard.html","status":"atual","subcategoria":"TKL Wireless Mechanical Keyboard"},"type":"real"},{"id":"kb-keychron-q1-pro","name":"Keychron Q1 Pro QMK/VIA Wireless Custom Mechanical Keyboard","brand":"Keychron","model":"Q1 Pro","category":"keyboard","description":"Teclado mecânico customizado 75% com chassi em alumínio CNC, gasket mount e suporte QMK/VIA.","image":"","specs":{"form_factor":"75%","chassis":"CNC 6063 Aluminum","mounting":"Double-Gasket","hot_swappable":true,"polling_rate_hz":1000,"connectivity":"Bluetooth 5.1, Wired USB-C","connection":"USB-C / Bluetooth","os":"Windows, macOS, Linux","length_mm":327.5,"width_mm":145,"height_mm":35.8,"site_oficial":"https://www.keychron.com/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard","status":"atual","subcategoria":"75% Custom Mechanical Keyboard"},"type":"real"},{"id":"mouse-logitech-g-pro-x-superlight-2","name":"Logitech G PRO X SUPERLIGHT 2 LIGHTSPEED","brand":"Logitech G","model":"910-006628","category":"mouse","description":"Mouse gamer sem fio ultraleve de 60g com sensor HERO 2 de até 44.000 DPI e switches híbridos LIGHTFORCE.","image":"","specs":{"weight_g":60,"sensor":"HERO 2","max_dpi":44000,"max_polling_rate_hz":8000,"switches":"LIGHTFORCE Hybrid Optical-Mechanical","connectivity":"LIGHTSPEED 2.4GHz, Wired USB-C","connection":"USB-A Receiver / USB-C","os":"Windows, macOS","length_mm":125,"width_mm":63.5,"height_mm":40,"site_oficial":"https://www.logitechg.com/pt-br/products/gaming-mice/pro-x2-superlight-wireless-mouse.html","status":"atual","subcategoria":"Wireless Esports Mouse"},"type":"real"},{"id":"mouse-razer-viper-v3-pro","name":"Razer Viper V3 Pro","brand":"Razer","model":"RZ01-05120100-R3U1","category":"mouse","description":"Mouse gamer simétrico sem fio de 54g com sensor Focus Pro 35K Gen-2 e dongle HyperPolling 8000Hz incluso.","image":"","specs":{"weight_g":54,"sensor":"Focus Pro 35K Optical Sensor Gen-2","max_dpi":35000,"max_polling_rate_hz":8000,"switches":"Razer Optical Mouse Switches Gen-3","connectivity":"Razer HyperSpeed Wireless 2.4GHz, Wired USB-C","connection":"USB-C HyperPolling Dongle","os":"Windows","length_mm":127.1,"width_mm":63.9,"height_mm":39.9,"site_oficial":"https://www.razer.com/gaming-mice/razer-viper-v3-pro","status":"atual","subcategoria":"Wireless Esports Mouse"},"type":"real"},{"id":"mouse-logitech-g502-hero","name":"Logitech G502 HERO","brand":"Logitech G","model":"910-005469","category":"mouse","description":"Mouse gamer com fio de 11 botões programáveis, sensor HERO 25K e sistema de pesos ajustáveis.","image":"","specs":{"weight_g":121,"sensor":"HERO 25K","max_dpi":25600,"max_polling_rate_hz":1000,"buttons":11,"connectivity":"Wired USB-A","connection":"USB-A","os":"Windows, macOS, ChromeOS","length_mm":132,"width_mm":75,"height_mm":40,"site_oficial":"https://www.logitechg.com/pt-br/products/gaming-mice/g502-hero-gaming-mouse.html","status":"atual","subcategoria":"Wired Gaming Mouse"},"type":"real"},{"id":"hs-hyperx-cloud-iii-wireless","name":"HyperX Cloud III Wireless","brand":"HyperX","model":"77Z45AA","category":"headset","description":"Headset gamer sem fio 2.4GHz com drivers angulados de 53mm, DTS Headphone:X Spatial Audio e bateria de até 120h.","image":"","specs":{"driver_mm":53,"frequency_response_hz":"10-21000","battery_hours":120,"microphone":"Detachable 10mm Boom Mic","connectivity":"2.4GHz Wireless (USB-C / USB-A Adapter)","platforms":"PC, PS5, PS4, Nintendo Switch","site_oficial":"https://hyperx.com/products/hyperx-cloud-iii-wireless-gaming-headset","status":"atual","subcategoria":"Wireless Gaming Headset"},"type":"real"},{"id":"hs-steelseries-arctis-nova-pro-wireless","name":"SteelSeries Arctis Nova Pro Wireless","brand":"SteelSeries","model":"61520","category":"headset","description":"Headset sem fio com Active Noise Cancellation, estação base OLED com DAC e baterias intercambiáveis (Infinity Power System).","image":"","specs":{"driver_mm":40,"anc":true,"hot_swap_battery":true,"connectivity":"2.4GHz Quantum 2.0 Wireless, Bluetooth 5.0, 3.5mm Wired","platforms":"PC, PS5, PS4, Nintendo Switch, Mobile","site_oficial":"https://steelseries.com/gaming-headsets/arctis-nova-pro-wireless","status":"atual","subcategoria":"Dual-Wireless ANC Gaming Headset"},"type":"real"},{"id":"hs-logitech-g-pro-x-2-lightspeed","name":"Logitech G PRO X 2 LIGHTSPEED","brand":"Logitech G","model":"981-001262","category":"headset","description":"Headset sem fio com drivers de grafeno de 50mm, LIGHTSPEED 2.4GHz, Bluetooth e entrada P2 3.5mm.","image":"","specs":{"driver_mm":50,"driver_material":"Graphene","battery_hours":50,"connectivity":"LIGHTSPEED 2.4GHz, Bluetooth, 3.5mm Wired","platforms":"PC, PS5, PS4, Nintendo Switch","site_oficial":"https://www.logitechg.com/pt-br/products/gaming-audio/pro-x-2-wireless-headset.html","status":"atual","subcategoria":"Wireless Esports Headset"},"type":"real"},{"id":"periph-elgato-stream-deck-mk2","name":"Elgato Stream Deck MK.2","brand":"Elgato","model":"10GBA9901","category":"peripheral","description":"Controlador de estúdio e automação com 15 teclas LCD personalizáveis e suporte destacável.","image":"","specs":{"lcd_keys":15,"interface":"USB 2.0 Type-C","connection":"USB-C to USB-A","os":"Windows 10/11, macOS","length_mm":118,"width_mm":84,"height_mm":25,"site_oficial":"https://www.elgato.com/us/en/p/stream-deck-mk2-black","status":"atual","subcategoria":"Stream & Macro Controller"},"type":"real"},{"id":"periph-hyperx-quadcast-s","name":"HyperX QuadCast S","brand":"HyperX","model":"4P5P7AA","category":"peripheral","description":"Microfone condensador USB com 4 padrões polares, shock mount antivibração e sensor tap-to-mute.","image":"","specs":{"polar_patterns":"Stereo, Omnidirectional, Cardioid, Bidirectional","sample_rate":"48kHz / 16-bit","rgb":true,"connection":"USB-C to USB-A","platforms":"PC, PS5, PS4, Mac","site_oficial":"https://hyperx.com/products/hyperx-quadcast-s-usb-microphone","status":"atual","subcategoria":"USB Condenser Microphone"},"type":"real"},{"id":"sim-bundle-logitech-g29","name":"Logitech G29 Driving Force Racing Wheel and Floor Pedals","brand":"Logitech G","model":"941-000110","category":"base-belt-gear","description":"Kit volante com Force Feedback de engrenagem helicoidal dupla, aro revestido em couro e pedais de 3 eixos.","image":"","specs":{"drive_type":"Dual-Motor Helical Gear FFB","rotation_deg":900,"wheel_diameter_mm":270,"pedals_included":"3 Pedals (Throttle, Brake with nonlinear rubber block, Clutch)","shifter_included":false,"platforms":"PC, PS5, PS4, PS3","connection":"USB 2.0","mounting":"Built-in Desk Clamps, M6 Hard-Mount Bolts","compatible_shifter":"Logitech Driving Force Shifter (DB9 direct to wheelbase)","wheel_length_mm":260,"wheel_width_mm":278,"wheel_height_mm":270,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/driving-force-racing-wheel.html","status":"atual","subcategoria":"Gear-Driven Wheel + Pedals Bundle"},"type":"real"},{"id":"sim-bundle-logitech-g920","name":"Logitech G920 Driving Force Racing Wheel and Floor Pedals","brand":"Logitech G","model":"941-000121","category":"base-belt-gear","description":"Versão Xbox e PC do volante Driving Force com Force Feedback de engrenagem helicoidal e pedais de 3 eixos.","image":"","specs":{"drive_type":"Dual-Motor Helical Gear FFB","rotation_deg":900,"wheel_diameter_mm":270,"pedals_included":"3 Pedals (Throttle, Brake, Clutch)","shifter_included":false,"platforms":"PC, Xbox Series X|S, Xbox One","connection":"USB 2.0","mounting":"Built-in Desk Clamps, M6 Hard-Mount Bolts","compatible_shifter":"Logitech Driving Force Shifter (DB9 direct to wheelbase)","wheel_length_mm":260,"wheel_width_mm":278,"wheel_height_mm":270,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/driving-force-racing-wheel.html","status":"atual","subcategoria":"Gear-Driven Wheel + Pedals Bundle"},"type":"real"},{"id":"sim-bundle-logitech-g923-ps","name":"Logitech G923 TRUEFORCE Racing Wheel and Pedals (PlayStation & PC)","brand":"Logitech G","model":"941-000147","category":"base-belt-gear","description":"Volante Driving Force com tecnologia háptica TRUEFORCE e mola progressiva no pedal de freio.","image":"","specs":{"drive_type":"Dual-Motor Helical Gear + TRUEFORCE","rotation_deg":900,"wheel_diameter_mm":270,"pedals_included":"3 Pedals (Progressive Spring Brake)","dual_clutch":true,"platforms":"PC, PS5, PS4","connection":"USB 2.0","mounting":"Built-in Desk Clamps, M6 Hard-Mount Bolts","compatible_shifter":"Logitech Driving Force Shifter","wheel_length_mm":260,"wheel_width_mm":278,"wheel_height_mm":270,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/g923-trueforce-sim-racing-wheel.html","status":"atual","subcategoria":"Gear-Driven TRUEFORCE Wheel + Pedals"},"type":"real"},{"id":"sim-bundle-thrustmaster-t300rs-gt","name":"Thrustmaster T300RS GT Edition","brand":"Thrustmaster","model":"4160681","category":"base-belt-gear","description":"Base dual-belt brushless de ~3.9 Nm com aro intercambiável de 28cm e pedais T3PA GT de 3 pedais.","image":"","specs":{"drive_type":"Brushless Dual-Belt FFB","peak_torque_nm":3.9,"rotation_deg":1080,"wheel_diameter_mm":280,"interchangeable_wheel":true,"pedals_included":"T3PA GT (3 Pedals)","platforms":"PC, PS5, PS4","connection":"USB","wheel_ecosystem":"Thrustmaster Screw-Thread Quick Release","mounting":"Desk Clamp, 2x M6 Hard-Mount","torque_nm":3.9,"encaixe_original":"Thrustmaster Screw-Thread Quick Release","quick_release":"Thrustmaster QR","site_oficial":"https://www.thrustmaster.com/en-us/products/t300rs-gt-edition/","status":"atual","subcategoria":"Belt-Driven Wheel + Pedals Bundle"},"type":"real"},{"id":"sim-bundle-moza-r5-bundle","name":"MOZA R5 Direct Drive Sim Racing Bundle","brand":"Moza Racing","model":"RS20","category":"base-dd","description":"Kit Direct Drive completo contendo base R5 (5.5 Nm), volante ES de 280mm, pedais SR-P Lite (2 pedais) e grampo de mesa.","image":"","specs":{"drive_type":"Direct Drive Servo Motor","peak_torque_nm":5.5,"wheel_diameter_mm":280,"pedals_included":"MOZA SR-P Lite (2 Pedals - Hall Sensor)","table_clamp_included":true,"platforms":"PC","connection":"USB","quick_release":"MOZA QR (NRG-style)","mounting":"Included Table Clamp, 4x M6 Bottom Mount","peak_power_w":90,"torque_nm":5.5,"site_oficial":"https://mozaracing.com/product/r5-bundle/","status":"atual","subcategoria":"Direct Drive Ready-to-Race Bundle"},"type":"real"},{"id":"sim-bundle-fanatec-csl-dd-r2r-5nm","name":"Fanatec CSL DD Ready2Race Bundle (5 Nm)","brand":"Fanatec","model":"CSL DD R2R 5Nm","category":"base-dd","description":"Kit Direct Drive composto por base CSL DD (5 Nm expansível para 8 Nm com Boost Kit 180), volante CSL Steering Wheel P1 V2 e pedais CSL Pedals.","image":"","specs":{"drive_type":"Direct Drive Outrunner Motor","peak_torque_nm":5,"upgradeable_torque_nm":8,"wheel_diameter_mm":300,"pedals_included":"Fanatec CSL Pedals (2 Pedals - Hall Sensor)","platforms":"PC, Xbox (com volante compatível Xbox)","connection":"USB-C","quick_release":"Fanatec QR2","mounting":"3x M6 T-Nuts (Bottom/Side Rails)","peak_power_w":90,"torque_nm":5,"encaixe_original":"QR2 Lite / QR1 Lite","site_oficial":"https://fanatec.com/eu-en/ready2race/csl-dd-ready2race-bundle-for-pc-5-nm","status":"atual","subcategoria":"Direct Drive Ready-to-Race Bundle"},"type":"real"},{"id":"sim-dd-moza-r9-v2","name":"MOZA R9 V2 Direct Drive Wheel Base","brand":"Moza Racing","model":"RS035","category":"base-dd","description":"Base Direct Drive compacta de 9 Nm com encoder de 15 bits e corpo em alumínio aeronáutico.","image":"","specs":{"drive_type":"Direct Drive","peak_torque_nm":9,"encoder_bits":15,"wireless_wheel_data":true,"platforms":"PC","quick_release":"MOZA QR","wheel_compatibility":"MOZA ES, MOZA CS V2P, MOZA RS V2, MOZA GS V2P, MOZA KS, MOZA FSR","pedal_ports":"RJ11 Pedal Port (SR-P / SR-P Lite)","accessory_ports":"Dash, Shifter, Handbrake, E-Stop","mounting":"4x M6 Bottom Mount, Front Mount (com adaptador)","peak_power_w":180,"length_mm":240,"width_mm":157,"height_mm":124,"torque_nm":9,"site_oficial":"https://mozaracing.com/product/r9-wheel-base/","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-moza-r12","name":"MOZA R12 Direct Drive Wheel Base","brand":"Moza Racing","model":"RS049","category":"base-dd","description":"Base Direct Drive de 12 Nm com algoritmo NexGen 3.0 FFB e anel deslizante condutivo de grau automotivo.","image":"","specs":{"drive_type":"Direct Drive","peak_torque_nm":12,"encoder_bits":15,"slip_ring":"Automotive-grade conductive slip ring","platforms":"PC","quick_release":"MOZA QR","mounting":"4x M6 Bottom Mount (66mm x 78.4mm)","connection":"USB","peak_power_w":216,"length_mm":225.87,"width_mm":156.68,"height_mm":123.99,"torque_nm":12,"site_oficial":"https://mozaracing.com/product/r12-wheel-base/","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-simagic-alpha-mini","name":"Simagic Alpha Mini Direct Drive Wheelbase (10 Nm)","brand":"Simagic","model":"Alpha Mini","category":"base-dd","description":"Base Direct Drive de 10 Nm com servo motor de 3 polos e processador dual-MCU de 40kHz.","image":"","specs":{"drive_type":"Direct Drive Servo Motor","peak_torque_nm":10,"refresh_rate_hz":40000,"wireless_wheel_power":true,"platforms":"PC","quick_release":"Simagic QR","wheel_compatibility":"Simagic GT Neo, Simagic GTS, Simagic FX, Simagic FX Pro, Simagic GT Pro","accessory_ports":"CAN-Bus (P1000/P2000 Pedals, DS-8X Shifter, TB-1 Handbrake)","mounting":"4x M6 Bottom Mount, Side Mount Brackets, Front Mount","peak_power_w":250,"length_mm":261,"width_mm":110,"height_mm":110,"torque_nm":10,"encaixe_original":"Simagic QR50 / QR70 (NRG-style)","site_oficial":"https://www.simagic.com/product/1","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-simagic-alpha-u","name":"Simagic Alpha U (Ultimate) Direct Drive Wheelbase (23 Nm)","brand":"Simagic","model":"Alpha U","category":"base-dd","description":"Base Direct Drive entusiasta de 23 Nm com encoder de 262.144 ppr.","image":"","specs":{"drive_type":"Direct Drive Servo Motor","peak_torque_nm":23,"encoder_ppr":262144,"refresh_rate_hz":40000,"platforms":"PC","quick_release":"Simagic QR","mounting":"Bottom Mount, Side Mount, Front Mount","peak_power_w":480,"length_mm":300.5,"width_mm":110,"height_mm":110,"torque_nm":23,"encaixe_original":"Simagic QR50 / QR70","site_oficial":"https://www.simagic.com/product/3","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-fanatec-clubsport-dd-plus","name":"Fanatec ClubSport DD+ (15 Nm Constant Torque)","brand":"Fanatec","model":"CS_DD_PLUS","category":"base-dd","description":"Base Direct Drive de 15 Nm de torque constante com FullForce e licença oficial PlayStation 5 / PC.","image":"","specs":{"drive_type":"Direct Drive Servo Motor","constant_torque_nm":15,"fullforce_haptics":true,"quick_release_installed":"QR2 Base-Side (Type-F)","platforms":"PC, PS5, PS4, Xbox (com volante Xbox)","quick_release":"Fanatec QR2","wheel_compatibility":"Volantes Fanatec com QR2 Wheel-Side","pedal_ports":"RJ12 Pedal Port","mounting":"T-Nut Rail System (Bottom & Side)","peak_power_w":360,"length_mm":295,"width_mm":160,"height_mm":160,"encaixe_original":"QR2","site_oficial":"https://fanatec.com/eu-en/racing-wheels-direct-drive-bases/direct-drive-bases/clubsport-dd-plus","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-asetek-forte-18nm","name":"Asetek Forte Direct Drive Wheelbase 18Nm","brand":"Asetek SimSports","model":"200102003","category":"base-dd","description":"Base Direct Drive de 18 Nm com encoder de 22 bits (0.000085 graus de resolução) e hub USB-C integrado.","image":"","specs":{"drive_type":"Direct Drive","peak_torque_nm":18,"encoder_bits":22,"integrated_usb_hub":"5x USB-C ports","platforms":"PC","quick_release":"Asetek Invicta/Forte/La Prima QR (com transmissão de energia e dados sem cabo)","mounting":"Bottom T-Nut Rails, Front Mount (com Asetek Front Mount), Side Mount","peak_power_w":400,"length_mm":293,"width_mm":133,"height_mm":133,"torque_nm":18,"site_oficial":"https://www.asetek.com/simsports/product/forte-direct-drive-wheelbase-18nm/","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-simucube-2-pro","name":"Simucube 2 Pro Direct Drive Wheelbase (25 Nm)","brand":"Simucube","model":"SC2-PRO","category":"base-dd","description":"Base Direct Drive de referência profissional com 25 Nm de torque, encoder de 22 bits e resposta ultrarrápida.","image":"","specs":{"drive_type":"Direct Drive Industrial Brushless Motor","peak_torque_nm":25,"encoder_bits":22,"wireless_wheel_support":"Simucube Wireless Wheel System","platforms":"PC","quick_release":"Simucube Quick Release (SQR)","mounting":"Front Mount 4x M8 (145mm PCD pattern)","note":"Não inclui pedais ou volante; suporta volantes USB de terceiros e volantes Simucube Wireless","peak_power_w":450,"length_mm":284,"width_mm":130,"height_mm":130,"torque_nm":25,"site_oficial":"https://simucube.com/simucube-2-pro/","status":"atual","subcategoria":"Direct Drive Wheelbase"},"type":"real"},{"id":"sim-dd-logitech-g-pro-racing-wheel-pc-ps","name":"Logitech G PRO Racing Wheel (PlayStation & PC)","brand":"Logitech G","model":"941-000180","category":"base-dd","description":"Base Direct Drive de 11 Nm com tecnologia TRUEFORCE, display OLED de configuração e aro D-shape com embreagem dupla.","image":"","specs":{"drive_type":"Direct Drive","peak_torque_nm":11,"trueforce":true,"wheel_diameter_mm":300,"dual_clutch":true,"platforms":"PC, PS5, PS4","quick_release":"Logitech G PRO QR","pedal_compatibility":"Logitech G PRO Racing Pedals, G29/G920/G923 Pedals via Logitech G Racing Adapter","mounting":"Integrated Desk Clamp, 3x M6 Hard-Mount","torque_nm":11,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/pro-racing-wheel.html","status":"atual","subcategoria":"Direct Drive Wheel + Base"},"type":"real"},{"id":"sim-wheel-simagic-gt-neo","name":"Simagic GT Neo Steering Wheel","brand":"Simagic","model":"GT Neo","category":"wheel","description":"Volante GT/Formula de 300mm em compósito de fibra de carbono forjada, 10 botões RGB, 2 encoders de polegar e 2 rotativos.","image":"","specs":{"diameter_mm":300,"style":"GT / Formula","material":"Carbon Fiber Composite","grips":"TPU","shift_paddles":2,"clutch_paddles":2,"rgb_buttons":10,"rotary_encoders":4,"simhub_support":true,"platforms":"PC","native_wheelbases":"Simagic Alpha Mini, Simagic Alpha, Simagic Alpha U (via wireless 2.4GHz)","third_party_wheelbase_support":"Compatível com bases de outras marcas via Simagic Maglink (USB direto no PC) + QR 50mm/70mm","width_mm":300,"quick_release":"Simagic QR","site_oficial":"https://www.simagic.com/product/43","status":"atual","subcategoria":"GT / Formula Steering Wheel"},"type":"real"},{"id":"sim-wheel-moza-ks","name":"MOZA KS GT Steering Wheel","brand":"Moza Racing","model":"RS047","category":"wheel","description":"Volante estilo GT borboleta de 300mm com 10 botões programáveis RGB de curso curto e borboletas magnéticas.","image":"","specs":{"diameter_mm":300,"style":"GT Butterfly","material":"Carbon Fiber Reinforced Composites","grips":"TPE Rubber","shift_paddles":2,"clutch_paddles":2,"rgb_buttons":10,"rotary_encoders":3,"platforms":"PC","native_wheelbases":"MOZA R5, MOZA R9, MOZA R12, MOZA R16, MOZA R21","third_party_wheelbase_support":"Compatível com bases de terceiros via MOZA Universal Hub Kit","width_mm":300,"site_oficial":"https://mozaracing.com/product/ks-steering-wheel/","status":"atual","subcategoria":"GT Butterfly Steering Wheel"},"type":"real"},{"id":"sim-wheel-fanatec-clubsport-formula-v25x","name":"Fanatec ClubSport Steering Wheel Formula V2.5 X","brand":"Fanatec","model":"CS_SW_FORM_V2.5X","category":"wheel","description":"Volante Fórmula de 270mm com placa frontal em fibra de carbono de 5mm, empunhadura em Alcantara e compatibilidade Xbox/PC/PS.","image":"","specs":{"diameter_mm":270,"style":"Formula","material":"5mm Carbon Fiber + Alcantara","display":"1\" 128x64 OLED","shift_paddles":"ClubSport Magnetic Paddle Module","buttons":11,"rotary_encoders":2,"platforms":"PC, Xbox Series X|S, Xbox One, PS5/PS4 (quando conectado a uma base licenciada PlayStation)","wheelbase_compatibility":"Fanatec CSL DD, GT DD Pro, ClubSport DD, ClubSport DD+, Podium DD1/DD2 (requer QR2 ou QR1 conforme base)","width_mm":270,"quick_release":"Fanatec QR2","site_oficial":"https://fanatec.com/eu-en/steering-wheels/clubsport-steering-wheel-formula-v2.5-x","status":"atual","subcategoria":"Formula Steering Wheel"},"type":"real"},{"id":"sim-wheel-thrustmaster-sf1000","name":"Thrustmaster Formula Wheel Add-On Ferrari SF1000 Edition","brand":"Thrustmaster","model":"4060172","category":"wheel","description":"Réplica em escala 1:1 do volante Ferrari SF1000 com tela LCD IPS interativa de 4.3 polegadas e placa de fibra de carbono.","image":"","specs":{"diameter_mm":280,"style":"Formula 1 Replica","display":"4.3\" IPS LCD (69 telemetry items)","material":"3mm Carbon Fiber Faceplate","shift_paddles":"Push-Pull Magnetic Aluminum","platforms":"PC, PS5, PS4, Xbox Series X|S, Xbox One (conforme a base Thrustmaster)","wheelbase_compatibility":"Thrustmaster T300, TX, T-GT, T-GT II, TS-PC, TS-XW, T818 (com adaptador Quick Release)","width_mm":280,"quick_release":"Thrustmaster QR","site_oficial":"https://www.thrustmaster.com/en-us/products/formula-wheel-add-on-ferrari-sf1000-edition/","status":"atual","subcategoria":"Formula Replica Steering Wheel"},"type":"real"},{"id":"sim-pedal-fanatec-csl-pedals-lc","name":"Fanatec CSL Pedals LC (3 Pedals with Load Cell Brake)","brand":"Fanatec","model":"CSL_P_LC","category":"pedals-loadcell","description":"Conjunto de 3 pedais em aço com acelerador e embreagem Hall sem contato e freio Load Cell de 60kg.","image":"","specs":{"pedal_count":3,"brake_sensor":"Load Cell (60 kg)","throttle_sensor":"Hall Effect","clutch_sensor":"Hall Effect","construction":"All-Metal Steel","platforms":"PC, PS5/PS4/Xbox (quando conectado via RJ12 a uma base Fanatec)","connection":"RJ12 (para base Fanatec), USB direto no PC (quando o Load Cell Kit está instalado)","site_oficial":"https://fanatec.com/eu-en/pedals/csl-pedals-lc","status":"atual","subcategoria":"Load Cell 3-Pedal Set"},"type":"real"},{"id":"sim-pedal-moza-srp-loadcell","name":"MOZA SR-P Pedals (2-Pedal Load Cell Set)","brand":"Moza Racing","model":"RS10","category":"pedals-loadcell","description":"Pedais de aço de alta resistência com sensor Load Cell de 100kg + sensor de ângulo no freio e acelerador Hall de 16 bits.","image":"","specs":{"pedal_count":2,"brake_sensor":"Load Cell (100 kg) + Angle Sensor","throttle_sensor":"16-bit Magnetic Encoder","clutch_optional":"MOZA SR-P Clutch Pedal vendido separadamente","construction":"High-strength Steel","platforms":"PC","connection":"USB direto no PC, RJ11 para bases MOZA (R5/R9/R12/R16/R21)","length_mm":364,"width_mm":354,"height_mm":215.5,"site_oficial":"https://mozaracing.com/product/srp-pedals/","status":"atual","subcategoria":"Load Cell 2-Pedal Set"},"type":"real"},{"id":"sim-pedal-simagic-p1000-3pedal","name":"Simagic P1000 Modular 3-Pedal Set","brand":"Simagic","model":"P1000","category":"pedals-loadcell","description":"Conjunto modular de 3 pedais usinados em alumínio CNC com freio Load Cell de 100kg, elastômeros intercambiáveis e suporte a motores hápticos P-HPR.","image":"","specs":{"pedal_count":3,"brake_sensor":"Load Cell (100 kg) / Hall Angle Switchable","throttle_sensor":"Hall Sensor","clutch_sensor":"Hall Sensor","construction":"CNC Aluminum Alloy","upgradeable_to_hydraulic":true,"haptic_motor_ready":"Suporta Simagic P-HPR","platforms":"PC","connection":"USB direto no PC, CAN-Bus para bases Simagic Alpha","length_mm":333.8,"width_mm":438.9,"height_mm":274.5,"site_oficial":"https://www.simagic.com/product/40","status":"atual","subcategoria":"Modular Load Cell 3-Pedal Set"},"type":"real"},{"id":"sim-pedal-heusinkveld-sprint-3pedal","name":"Heusinkveld Sim Pedals Sprint (3-Pedal Set)","brand":"Heusinkveld","model":"HE-SP3","category":"pedals-loadcell","description":"Conjunto de 3 pedais em aço cortado a laser com freio Load Cell de até 65kg (força no pedal) e software SmartControl.","image":"","specs":{"pedal_count":3,"brake_sensor":"Load Cell (120kg cell / 65kg max pedal force)","throttle_sensor":"Load Cell","clutch_sensor":"Load Cell (Regressive spring curve)","construction":"CNC Laser-Cut Steel","platforms":"PC","connection":"USB direto no PC","mounting":"Requer cockpit rígido ou baseplate dedicada (não recomendado para uso solto no chão)","length_mm":250,"width_mm":310,"height_mm":240,"site_oficial":"https://heusinkveld.com/shop/sim-pedals/sim-pedals-sprint/","status":"atual","subcategoria":"Load Cell 3-Pedal Set"},"type":"real"},{"id":"sim-pedal-asetek-invicta-hydraulic-2pedal","name":"Asetek Invicta Hydraulic Sim Racing Pedals (Throttle & Brake)","brand":"Asetek SimSports","model":"200201001","category":"pedals","description":"Pedais hidráulicos com sistema T.H.O.R.P. (Twin Hydraulic Opposing Rapid Pistons) capaz de medir até 100 bar / 185kg no pedal.","image":"","specs":{"pedal_count":2,"brake_sensor":"Hydraulic Pressure Sensor (100 bar / up to 185kg pedal force)","throttle_sensor":"16-bit Magnetic Hall Sensor","construction":"CNC Anodized Aluminum","clutch_addon":"Invicta Clutch System","platforms":"PC","connection":"USB-C direto no PC","length_mm":438,"width_mm":236,"height_mm":286,"site_oficial":"https://www.asetek.com/simsports/product/invicta-pedals/","status":"atual","subcategoria":"Hydraulic 2-Pedal Set"},"type":"real"},{"id":"sim-pedal-thrustmaster-t-lcm","name":"Thrustmaster T-LCM Pedals","brand":"Thrustmaster","model":"4060121","category":"pedals-loadcell","description":"Pedais magnéticos (H.E.A.R.T.) de 3 eixos com freio Load Cell de 100kg e cabeças 100% em metal.","image":"","specs":{"pedal_count":3,"brake_sensor":"Load Cell (100 kg)","throttle_sensor":"H.E.A.R.T. Magnetic Sensor (16-bit)","clutch_sensor":"H.E.A.R.T. Magnetic Sensor (16-bit)","platforms":"PC, PS5, PS4, Xbox Series X|S, Xbox One","connection":"USB direto no PC (16-bit), RJ12 para bases Thrustmaster T-Series (12-bit)","length_mm":340,"width_mm":380,"height_mm":210,"site_oficial":"https://www.thrustmaster.com/en-us/products/t-lcm-pedals/","status":"atual","subcategoria":"Load Cell 3-Pedal Set"},"type":"real"},{"id":"sim-shifter-simagic-ds-8x","name":"Simagic DS-8X Shifter (8-Speed H-Pattern & Sequential)","brand":"Simagic","model":"DS-8X","category":"shifter","description":"Câmbio todo em metal com troca instantânea via chave entre modo H-pattern (8 marchas + ré com trava) e modo sequencial.","image":"","specs":{"modes":"H-Pattern (8 Gears + Reverse), Sequential","switchable_on_the_fly":true,"adjustable_tension":true,"construction":"CNC Aluminum & Steel","platforms":"PC","connection":"USB direto no PC, CAN-Bus para bases Simagic","mounting":"Bottom M6 Bolts, Side Mounting Bracket","length_mm":170,"width_mm":102,"height_mm":264.5,"site_oficial":"https://www.simagic.com/product/29","status":"atual","subcategoria":"Dual-Mode H-Pattern & Sequential Shifter"},"type":"real"},{"id":"sim-shifter-thrustmaster-th8a","name":"Thrustmaster TH8A Add-On Shifter","brand":"Thrustmaster","model":"4060059","category":"shifter","description":"Câmbio metálico com sensor magnético H.E.A.R.T. e duas placas intercambiáveis (7+R em H e Sequencial +/-).","image":"","specs":{"modes":"H-Pattern (7 Gears + Reverse), Sequential (+/-)","sensor":"H.E.A.R.T. Hall Effect","construction":"100% Internal Metal Mechanism","platforms":"PC, PS5, PS4, Xbox Series X|S, Xbox One","connection":"USB (PC), DIN (Direto nas bases Thrustmaster para consoles)","mounting":"Built-in Clamp, M6 Cockpit Threads","site_oficial":"https://www.thrustmaster.com/en-us/products/th8a-shifter-add-on/","status":"atual","subcategoria":"Dual-Mode H-Pattern & Sequential Shifter"},"type":"real"},{"id":"sim-shifter-moza-hgp","name":"MOZA HGP 7+R H-Pattern Shifter","brand":"Moza Racing","model":"RS039","category":"shifter","description":"Câmbio H-pattern de 7 marchas + ré usinado em alumínio CNC com sistema inteligente de punta-tacco (downshift throttle blip).","image":"","specs":{"modes":"H-Pattern (7 Gears + Reverse)","auto_blip":true,"construction":"CNC Anodized Aviation-Grade Aluminum","platforms":"PC","connection":"USB direto no PC, RJ11 para bases MOZA","mounting":"Bottom M6 Bolts, Side Mount (com suporte opcional)","length_mm":168.5,"width_mm":106,"height_mm":264,"site_oficial":"https://mozaracing.com/product/moza-hgp-shifter/","status":"atual","subcategoria":"H-Pattern Shifter"},"type":"real"},{"id":"sim-shifter-moza-sgp","name":"MOZA SGP Sequential Shifter","brand":"Moza Racing","model":"RS056","category":"shifter","description":"Câmbio sequencial dedicado em alumínio aeroespacial com sensor Hall sem contato e alavanca multifunção.","image":"","specs":{"modes":"Sequential","sensor":"Non-contact Hall Sensor","adjustable_damping":true,"construction":"Aerospace-grade Aluminum","platforms":"PC","connection":"USB direto no PC, RJ11 para bases MOZA","length_mm":175,"width_mm":93,"height_mm":295,"site_oficial":"https://mozaracing.com/product/moza-sgp-sequential-shifter/","status":"atual","subcategoria":"Sequential Shifter"},"type":"real"},{"id":"sim-shifter-logitech-driving-force","name":"Logitech G Driving Force Shifter","brand":"Logitech G","model":"941-000119","category":"shifter","description":"Câmbio H-pattern de 6 marchas + ré (pressionar para baixo) projetado para volantes G29, G920 e G923.","image":"","specs":{"modes":"H-Pattern (6 Gears + Push-down Reverse)","construction":"Steel Shaft + Leather Boot/Knob","platforms":"PC, PS5, PS4, Xbox Series X|S, Xbox One","connection":"DB9 Female (conecta diretamente na base G29/G920/G923; requer Logitech G Racing Adapter para uso USB standalone no PC)","length_mm":176.4,"width_mm":146.4,"height_mm":206.5,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/driving-force-shifter.html","status":"atual","subcategoria":"H-Pattern Shifter"},"type":"real"},{"id":"sim-hb-moza-hbp","name":"MOZA HBP Handbrake","brand":"Moza Racing","model":"RS040","category":"handbrake","description":"Freio de mão em alumínio CNC com sensor angular de 16 bits sem contato e suporte ajustável vertical/horizontal.","image":"","specs":{"sensor":"16-bit High-Precision Angle Sensor","orientation":"Horizontal, Vertical","adjustable_spring":true,"construction":"CNC Anodized Aluminum","platforms":"PC","connection":"USB direto no PC, RJ11 para bases MOZA","length_mm":238.5,"width_mm":66,"height_mm":300,"site_oficial":"https://mozaracing.com/product/moza-hbp-handbrake/","status":"atual","subcategoria":"Load Cell / Angle Handbrake"},"type":"real"},{"id":"sim-hb-simagic-tb-1","name":"Simagic TB-1 Load Cell Handbrake","brand":"Simagic","model":"TB-1","category":"handbrake","description":"Freio de mão com célula de carga de 100kg, elastômeros ajustáveis e montagem em dois ângulos.","image":"","specs":{"sensor":"Load Cell (100 kg)","orientation":"Horizontal, Vertical","construction":"CNC Aluminum","platforms":"PC","connection":"USB direto no PC, CAN-Bus para bases Simagic","length_mm":182,"width_mm":66,"height_mm":291,"site_oficial":"https://www.simagic.com/product/30","status":"atual","subcategoria":"Load Cell Handbrake"},"type":"real"},{"id":"sim-hb-thrustmaster-tss","name":"Thrustmaster TSS Handbrake Sparco Mod+","brand":"Thrustmaster","model":"4060107","category":"handbrake","description":"Freio de mão progressivo e câmbio sequencial licenciado pela Sparco com sensor magnético H.E.A.R.T.","image":"","specs":{"modes":"Progressive Handbrake, Sequential Shifter","sensor":"H.E.A.R.T. Hall Effect","construction":"90% Metal (Steel & Aluminum)","platforms":"PC, PS5, PS4, Xbox Series X|S, Xbox One","connection":"USB (PC), DIN (Bases Thrustmaster para consoles)","site_oficial":"https://www.thrustmaster.com/en-us/products/tss-handbrake/","status":"atual","subcategoria":"Progressive Handbrake & Sequential Shifter"},"type":"real"},{"id":"sim-cockpit-simlab-gt1-evo","name":"Sim-Lab GT1 Evo Sim Racing Cockpit","brand":"Sim-Lab","model":"SL-GT1-EVO","category":"cockpit","description":"Cockpit modular em perfil estrutural de alumínio anodizado preto 80x40mm sem flexão para bases Direct Drive.","image":"","specs":{"profile_type":"80x40mm & 40x40mm T-Slot Aluminum Extrusion","seat_included":false,"side_shifter_arm_included":true,"wheelbase_compatibility":"Suporta Logitech, Thrustmaster, Fanatec, MOZA, Simagic, Asetek e Simucube (via front mount opcional)","seat_compatibility":"Bancos bucket com suportes laterais ou bancos reclináveis com trilhos (290mm spacing)","length_mm":1350,"width_mm":580,"height_mm":770,"site_oficial":"https://sim-lab.eu/products/gt1-evo-sim-racing-cockpit","status":"atual","subcategoria":"8020 Aluminum Profile Cockpit"},"type":"real"},{"id":"sim-cockpit-simlab-p1x-pro","name":"Sim-Lab P1X Pro Sim Racing Cockpit","brand":"Sim-Lab","model":"SL-P1X-PRO","category":"cockpit","description":"Cockpit flagship em perfil de alumínio de 160x40mm projetado para bases Direct Drive de alto torque e sistemas de movimento.","image":"","specs":{"profile_type":"160x40mm Extruded Aluminum","seat_included":false,"mount_options":"Front Mount, Wheel Deck, Fanatec Podium Mount","wheelbase_compatibility":"Universal DD (Simucube 2, Asetek Invicta, Fanatec DD+, Simagic Alpha U)","motion_ready":true,"length_mm":1410,"width_mm":660,"height_mm":830,"site_oficial":"https://sim-lab.eu/products/p1x-pro-sim-racing-cockpit","status":"atual","subcategoria":"Heavy-Duty Aluminum Profile Cockpit"},"type":"real"},{"id":"sim-cockpit-next-level-racing-gtelite","name":"Next Level Racing GTElite Racing Simulator Cockpit (Wheel Plate Edition)","brand":"Next Level Racing","model":"NLR-E023","category":"cockpit","description":"Cockpit em perfil de alumínio 100x40mm anodizado com postura GT e suporte para câmbio/freio de mão incluso.","image":"","specs":{"profile_type":"100x40mm Post-Anodized Aluminum","seat_included":false,"supported_user_height_cm":"120 to 210","max_user_weight_kg":150,"wheelbase_compatibility":"Pré-furado para Logitech, Thrustmaster, Fanatec, MOZA, Simagic, Simucube","length_mm":1480,"width_mm":825,"height_mm":865,"site_oficial":"https://nextlevelracing.com/products/gtelite-wheel-plate-edition/","status":"atual","subcategoria":"Aluminum Profile Cockpit"},"type":"real"},{"id":"sim-cockpit-playseat-trophy","name":"Playseat Trophy - Black","brand":"Playseat","model":"R.AC.00311","category":"cockpit","description":"Cockpit tubular em aço carbono leve (17kg) com assento integrado ActiFit desenvolvido para suportar bases Direct Drive.","image":"","specs":{"frame_material":"Powder-coated Carbon Steel","seat_included":true,"weight_kg":17,"max_user_weight_kg":122,"wheelbase_compatibility":"Compatível com bases DD de médio torque (Logitech G PRO, Fanatec CSL DD, MOZA R9, Thrustmaster T818)","length_mm":1400,"width_mm":580,"height_mm":1000,"site_oficial":"https://www.playseatstore.com/product/playseat-trophy-black","status":"atual","subcategoria":"Tubular Frame Cockpit"},"type":"real"},{"id":"sim-cockpit-next-level-racing-f-gt-lite","name":"Next Level Racing F-GT Lite Foldable Simulator Cockpit","brand":"Next Level Racing","model":"NLR-S015","category":"cockpit","description":"Cockpit tubular dobrável com ajuste rápido entre posição Fórmula e GT.","image":"","specs":{"frame_material":"Tubular Steel + NLR Hubs","seat_included":true,"foldable":true,"max_user_weight_kg":130,"wheelbase_compatibility":"Recomendado para volantes de engrenagem, correia e DD até ~8 Nm (Logitech G29/G923, Thrustmaster T300, Fanatec CSL DD)","length_mm":1750,"width_mm":750,"height_mm":1270,"site_oficial":"https://nextlevelracing.com/products/f-gt-lite/","status":"atual","subcategoria":"Foldable Tubular Cockpit"},"type":"real"},{"id":"sim-stand-next-level-racing-wheel-stand-20","name":"Next Level Racing Wheel Stand 2.0","brand":"Next Level Racing","model":"NLR-S023","category":"cockpit","description":"Suporte de volante dobrável em aço cortado a laser com bandeja para travar rodas de cadeira gamer (Gaming Chair Cradle).","image":"","specs":{"construction":"Laser-Cut Carbon Steel","foldable":true,"gaming_chair_cradle":true,"shifter_plate_included":true,"wheelbase_compatibility":"Suporta bases Direct Drive até ~10-13 Nm (MOZA R9/R12, Fanatec CSL DD, Logitech G PRO)","upgrade_path":"Expansível para cockpit completo com Next Level Racing GT Seat Add-on","length_mm":925,"width_mm":575,"height_mm":785,"site_oficial":"https://nextlevelracing.com/products/racing-wheel-stand-2-0/","status":"atual","subcategoria":"Foldable Heavy-Duty Wheel Stand"},"type":"real"},{"id":"sim-stand-gt-omega-apex","name":"GT Omega APEX Steering Wheel Stand","brand":"GT Omega","model":"APEX Wheel Stand","category":"cockpit","description":"Suporte dobrável em aço de estrutura triangular com placa de câmbio inclusa.","image":"","specs":{"construction":"Steel","foldable":true,"shifter_mount_included":true,"wheelbase_compatibility":"Logitech, Thrustmaster, Fanatec CSL DD, MOZA R5/R9","upgrade_path":"Expansível com GT Omega APEX Rear Seat Frame","length_mm":840,"width_mm":550,"height_mm":820,"site_oficial":"https://www.gtomega.com/products/apex-steering-wheel-stand","status":"atual","subcategoria":"Foldable Wheel Stand"},"type":"real"},{"id":"sim-seat-sparco-grid-q","name":"Sparco Grid Q QRT Fiberglass Racing Seat","brand":"Sparco","model":"008009RNR","category":"seat","description":"Banco concha em fibra de vidro tecnologia QRT com almofadas modulares e fixação lateral.","image":"","specs":{"shell_material":"QRT Fiberglass","type":"Fixed Bucket Seat","mounting_type":"Side Mount (290mm spacing)","fia_homologated":true,"cockpit_compatibility":"Cockpits de perfil de alumínio (requer suportes laterais / side mount brackets e trilhos deslizantes)","site_oficial":"https://www.sparcousa.com/product/grid-q","status":"atual","subcategoria":"Fiberglass Bucket Seat"},"type":"real"},{"id":"sim-seat-next-level-racing-ers3","name":"Next Level Racing ERS3 Elite Reclining Seat","brand":"Next Level Racing","model":"NLR-E050","category":"seat","description":"Banco reclinável com mecanismo duplo de trava reforçado para frenagens fortes com pedais Load Cell e trilhos duplos inclusos.","image":"","specs":{"type":"Reclining Seat","recliner_mechanism":"Dual Locking Recliner","sliders_included":true,"max_user_weight_kg":150,"cockpit_compatibility":"Cockpits de perfil de alumínio (montagem inferior direta nos perfis)","length_mm":620,"width_mm":580,"height_mm":920,"site_oficial":"https://nextlevelracing.com/products/ers3-elite-reclining-seat/","status":"atual","subcategoria":"Reclining Sim Racing Seat"},"type":"real"},{"id":"sim-mount-simlab-vario-triple","name":"Sim-Lab Freestanding Vario Triple Monitor Mount","brand":"Sim-Lab","model":"SL-VTM","category":"mount","description":"Suporte independente em perfil de alumínio para 3 monitores de 27\" a 32\" com adaptadores VESA Vario de microajuste milimétrico.","image":"","specs":{"screen_count":3,"supported_screen_size_inch":"27 to 32 (up to 43\" ultrawide)","micro_adjustment":"Vario VESA Adapters included","vesa_standards":"75x75 mm, 100x100 mm","width_mm":1350,"height_mm":1245,"depth_mm":580,"site_oficial":"https://sim-lab.eu/products/vario-triple-monitor-mount-sim-racing","status":"atual","subcategoria":"Freestanding Triple Monitor Stand"},"type":"real"},{"id":"sim-mount-next-level-racing-elite-single-free","name":"Next Level Racing Elite Freestanding Single Monitor Stand - Black Edition","brand":"Next Level Racing","model":"NLR-E037","category":"mount","description":"Suporte independente em perfil de alumínio para 1 monitor de 21\" a 65\" (incluindo super ultrawide 49\" e 57\").","image":"","specs":{"screen_count":1,"supported_screen_size_inch":"21 to 65","vesa_standards":"75x75 mm, 100x100 mm, 200x100 mm, 200x200 mm","width_mm":730,"height_mm":1385,"depth_mm":710,"site_oficial":"https://nextlevelracing.com/products/elite-freestanding-single-monitor-stand-black-edition/","status":"atual","subcategoria":"Freestanding Single Monitor Stand"},"type":"real"},{"id":"sim-dash-moza-cm2","name":"MOZA CM2 HD Racing Dash","brand":"Moza Racing","model":"RS071","category":"sim-accessory","description":"Painel de telemetria digital de 5 polegadas (720p, 60Hz) touchscreen com 10 LEDs RGB de RPM e editor de UI no Pit House.","image":"","specs":{"screen_size_inch":5,"resolution":"1280x720","refresh_rate_hz":60,"touchscreen":true,"rpm_leds":10,"housing":"Aluminum Alloy","platforms":"PC","connection":"RJ11 para bases MOZA (R5/R9/R12/R16/R21), USB direto no PC (funciona com qualquer marca de base)","length_mm":127.8,"width_mm":77.6,"height_mm":16.4,"site_oficial":"https://mozaracing.com/product/moza-cm2-hd-racing-dash/","status":"atual","subcategoria":"HD Digital Racing Dash"},"type":"real"},{"id":"sim-dash-grid-porsche-911-gt3-cup-ddu","name":"GRID Porsche 911 GT3 Cup Display Unit","brand":"GRID Engineering","model":"GRID-DDU-911","category":"sim-accessory","description":"Display de telemetria licenciado pela Porsche com tela IPS de 5 polegadas, 20 LEDs RGB e suporte total ao SimHub.","image":"","specs":{"screen_size_inch":5,"resolution":"854x480","telemetry_leds":20,"housing":"Billet Anodized Aluminum","software":"SimHub / RaceDirector","platforms":"PC","connection":"USB","mounting":"Suportes magnéticos/parafusados para bases Simucube, Fanatec, Simagic, MOZA e Asetek","site_oficial":"https://grid-engineering.com/products/porsche-911-gt3-cup-display-unit","status":"atual","subcategoria":"Telemetry Display Unit (DDU)"},"type":"real"},{"id":"sim-btn-pxn-cb1","name":"PXN CB1 Racing Control Box","brand":"PXN","model":"PXN-CB1","category":"sim-accessory","description":"Caixa de botões auxiliar USB para simulação com 30 funções programáveis, chave de partida Engine Start e encoders rotativos.","image":"","specs":{"programmable_inputs":30,"rotary_encoders":2,"toggle_switches":3,"engine_start_button":true,"backlighting":"RGB","platforms":"PC","connection":"USB-C to USB-A","mounting":"Desk Clamp, VESA 75x75mm Mount","length_mm":185,"width_mm":135,"height_mm":65,"site_oficial":"https://www.e-pxn.com/products/accessories/pxn-cb1","status":"atual","subcategoria":"Sim Racing Control Box"},"type":"real"},{"id":"sim-btn-logitech-g-farm-side-panel","name":"Logitech G Saitek Farm Sim Vehicle Side Panel","brand":"Logitech G","model":"945-000013","category":"sim-accessory","description":"Painel lateral USB com 25 botões programáveis, roda de controle de cruzeiro e mini-stick de 6 eixos.","image":"","specs":{"programmable_buttons":25,"axes":6,"mounting":"Integrated Desk Clamp","platforms":"PC, macOS","connection":"USB 2.0","length_mm":168,"width_mm":337,"height_mm":192,"site_oficial":"https://www.logitechg.com/pt-br/products/farm/farm-simulator-side-panel.html","status":"atual","subcategoria":"Auxiliary Control Panel"},"type":"real"},{"id":"sim-haptic-buttkicker-gamer-pro","name":"ButtKicker Gamer PRO Haptic Transducer + BKA-PRO Amplifier","brand":"ButtKicker","model":"BK-GR-PRO","category":"sim-accessory","description":"Transdutor tátil magnético com amplificador digital de 150W e suporte EasyClamp para telemetria SimHub (zebras, trocas de marcha, RPM).","image":"","specs":{"amplifier_power_w":150,"frequency_response_hz":"5-200","mounting":"EasyClamp Post Mount","platforms":"PC (via USB/3.5mm + SimHub ou HaptiConnect), Consoles (via saída de áudio)","cockpit_compatibility":"Fixa em tubos ou perfis com adaptador de montagem","max_power_w":150,"site_oficial":"https://thebuttkicker.com/products/buttkicker-gamer-pro","status":"atual","subcategoria":"Tactile Transducer / Bass Shaker"},"type":"real"},{"id":"sim-haptic-simagic-p-hpr","name":"Simagic P-HPR Haptic Pedals Reactor","brand":"Simagic","model":"P-HPR","category":"sim-accessory","description":"Motor linear háptico de precisão montado diretamente atrás do pedal para simular ABS, travamento de rodas e controle de tração.","image":"","specs":{"actuator_type":"Linear Motor","frequency_adjustable":true,"amplitude_adjustable":true,"platforms":"PC","pedal_compatibility":"Simagic P1000 (encaixe direto), Simagic P2000 (requer suporte P-HPR), Outros pedais via suportes 3D/adaptadores + Simagic P-HPR Control Box","length_mm":78,"width_mm":43.2,"height_mm":38.6,"site_oficial":"https://www.simagic.com/product/41","status":"atual","subcategoria":"Pedal Haptic Reactor"},"type":"real"},{"id":"sim-haptic-dayton-audio-bst-1","name":"Dayton Audio BST-1 High Power Pro Tactile Bass Shaker 50W","brand":"Dayton Audio","model":"295-244","category":"sim-accessory","description":"Transdutor tátil de 50W RMS / 4 Ohms muito utilizado sob o banco e pedaleira em conjunto com amplificador externo e SimHub.","image":"","specs":{"rms_power_w":50,"impedance_ohm":4,"frequency_response_hz":"10-80","platforms":"PC (via Amplificador externo + Placa de som USB + SimHub)","requirement":"Requer amplificador externo de áudio (ex: Nobsound NS-10G / Fosi Audio)","rms_w":50,"diameter_mm":146,"height_mm":64,"site_oficial":"https://www.daytonaudio.com/product/1245/bst-1-high-power-pro-tactile-bass-shaker-50-watts","status":"atual","subcategoria":"Bass Shaker Transducer"},"type":"real"},{"id":"sim-motion-nlr-motion-platform-v3","name":"Next Level Racing Motion Platform V3","brand":"Next Level Racing","model":"NLR-M001V3","category":"motion","description":"Plataforma de movimento 2-DOF (Pitch e Roll) projetada especificamente para mover apenas o banco com velocidade angular de 200 graus/s.","image":"","specs":{"dof":2,"movements":"Pitch (+/- 10°), Roll (+/- 10°)","max_speed_deg_s":200,"max_payload_kg":130,"noise_level_dba":50,"platforms":"PC (via USB + NLR Platform Manager)","cockpit_compatibility":"Instalação direta em cockpits Next Level Racing (F-GT, GTtrack, F-GT Elite, GTElite) e adaptável a perfis 8020","max_power_w":350,"length_mm":510,"width_mm":430,"height_mm":210,"site_oficial":"https://nextlevelracing.com/products/next-level-racing-motion-platform-v3/","status":"atual","subcategoria":"2-DOF Seat Mover Motion Platform"},"type":"real"},{"id":"sim-motion-d-box-g5-4250i","name":"D-BOX G5 4250i Haptic Motion System (4 Actuators)","brand":"D-BOX","model":"G5 4250i","category":"motion","description":"Sistema completo de 4 atuadores hápticos de 1.5 polegada de curso (Pitch, Roll, Heave + vibração de textura de pista) licenciado oficialmente pela FIA.","image":"","specs":{"actuators":4,"stroke_inch":1.5,"dof":"3-DOF (Pitch, Roll, Heave) + High-Frequency Haptics","max_payload_kg":544,"fia_licensed":true,"platforms":"PC (USB)","cockpit_compatibility":"Requer suportes de montagem para atuadores D-BOX compatíveis com cockpits de perfil de alumínio (ex: Sim-Lab P1X Pro, NLR Elite)","site_oficial":"https://www.d-box.com/en/sim-racing","status":"atual","subcategoria":"4-Actuator 3-DOF Haptic Motion System"},"type":"real"},{"id":"sim-acc-logitech-g-racing-adapter","name":"Logitech G Racing Adapter","brand":"Logitech G","model":"943-000435","category":"sim-accessory","description":"Adaptador oficial com dial de ajuste da força de frenagem que permite conectar pedais G29/G920/G923 e Driving Force Shifter à base Logitech G PRO ou direto no PC via USB.","image":"","specs":{"dial_control":"Brake Force Adjustment Dial","ports":"2x DB9 Male (Pedals & Shifter), 1x Micro-USB Output","platforms":"PC (USB standalone), PS5/PS4/Xbox (quando conectado à base Logitech G PRO)","compatible_devices":"Logitech Driving Force Shifter, Pedais G29, Pedais G920, Pedais G923","length_mm":108,"width_mm":54,"height_mm":34,"site_oficial":"https://www.logitechg.com/pt-br/products/driving/racing-adapter.html","status":"atual","subcategoria":"Cross-Generation Pedal & Shifter Adapter"},"type":"real"},{"id":"sim-acc-simagic-maglink","name":"Simagic Maglink","brand":"Simagic","model":"Maglink","category":"sim-accessory","description":"Adaptador magnético com cabo USB-C trançado para conectar volantes Simagic (como o GT Neo) diretamente ao PC para uso com bases de outras marcas.","image":"","specs":{"connector":"Magnetic Breakaway USB-C","platforms":"PC","compatible_wheels":"Simagic GT Neo, Simagic FX, Simagic FX Pro, Simagic GTS","note":"Permite controle total de LEDs/telemetria via SimHub em bases Fanatec, MOZA, Asetek e Simucube","site_oficial":"https://www.simagic.com/product/44","status":"atual","subcategoria":"Magnetic Telemetry & USB Wheel Adapter"},"type":"real"},{"id":"sim-acc-moza-universal-hub-kit","name":"MOZA Universal Hub Kit","brand":"Moza Racing","model":"RS048","category":"sim-accessory","description":"Hub adaptador com cabo espiralado que permite usar volantes MOZA (KS, FSR, GS V2P, RS V2) em bases Direct Drive de terceiros.","image":"","specs":{"ports":"Dash, Pedals, Shifter, Handbrake, E-Stop, USB to PC","platforms":"PC","compatible_wheels":"MOZA KS, MOZA FSR, MOZA GS V2P, MOZA RS V2, MOZA CS V2P","site_oficial":"https://mozaracing.com/product/universal-hub-kit/","status":"atual","subcategoria":"Third-Party Wheelbase Adapter Hub"},"type":"real"},{"id":"sim-acc-fanatec-qr2-base-side-type-c","name":"Fanatec QR2 Base-Side (Type-C)","brand":"Fanatec","model":"QR2_BS_C","category":"sim-accessory","description":"Adaptador para atualizar o eixo das bases CSL DD e Gran Turismo DD Pro do padrão QR1 para o sistema QR2.","image":"","specs":{"material":"CNC Machined Aluminum","compatible_wheelbases":"Fanatec CSL DD, Fanatec Gran Turismo DD Pro","site_oficial":"https://fanatec.com/eu-en/accessories/steering-wheel-accessories/qr2-base-side-type-c","status":"atual","subcategoria":"Quick Release Base Adapter"},"type":"real"},{"id":"vr-meta-quest-3-512gb","name":"Meta Quest 3 (512GB)","brand":"Meta","model":"899-00583-01","category":"vr","description":"Headset VR/MR com lentes Pancake, resolução de 2064x2208 por olho, até 120Hz e suporte PCVR via cabo Link USB-C ou Wi-Fi 6E.","image":"","specs":{"resolution_per_eye":"2064x2208","panel_type":"Dual LCD","lens_type":"Pancake","refresh_rates_hz":"72, 80, 90, 120","storage_gb":512,"ipd_adjustment":"Continuous (58-71mm)","pcvr_connection":"Meta Quest Link USB-C Cable, Air Link / Virtual Desktop (Wi-Fi 6/6E)","pc_requirement":"GPU compatível com VR (ex: RTX 3060 / RX 6700 XT ou superior)","site_oficial":"https://www.meta.com/quest/quest-3/","status":"atual","subcategoria":"Standalone & PCVR Headset"},"type":"real"},{"id":"vr-bigscreen-beyond","name":"Bigscreen Beyond","brand":"Bigscreen","model":"Beyond","category":"vr","description":"Headset PCVR dedicado ultraleve de 127g com telas Micro-OLED (2560x2560 por olho) e almofada facial personalizada.","image":"","specs":{"weight_g":127,"resolution_per_eye":"2560x2560","panel_type":"Dual Micro-OLED","lens_type":"Pancake","refresh_rates_hz":"75, 90","pcvr_connection":"DisplayPort 1.4 + 2x USB 3.0 (via Link Box)","tracking_requirement":"Requer estações base SteamVR Lighthouse 1.0 ou 2.0 (vendidas separadamente)","site_oficial":"https://www.bigscreenvr.com/","status":"atual","subcategoria":"Ultra-Light PCVR Micro-OLED Headset"},"type":"real"},{"id":"vr-pimax-crystal-light","name":"Pimax Crystal Light","brand":"Pimax","model":"Crystal Light","category":"vr","description":"Headset PCVR dedicado sem bateria com resolução QLED + Mini-LED de 2880x2880 por olho, lentes asféricas de vidro e tracking inside-out.","image":"","specs":{"resolution_per_eye":"2880x2880","panel_type":"QLED + Mini-LED","lens_type":"Glass Aspheric","refresh_rates_hz":"60, 72, 90, 120","tracking":"Inside-out (4 cameras) / Optional Lighthouse Faceplate","pcvr_connection":"DisplayPort 1.4a + USB 3.0","pc_requirement":"Windows 10/11 + GPU RTX 3070 / RX 6800 XT ou superior","site_oficial":"https://pimax.com/products/pimax-crystal-light","status":"atual","subcategoria":"High-Resolution PCVR Headset"},"type":"real"},{"id":"sim-mon-samsung-odyssey-g9-g95c-49","name":"Samsung Odyssey G9 49\" DQHD 240Hz 1000R (LS49CG954SLXZD)","brand":"Samsung","model":"LS49CG954SLXZD","category":"ultrawide","description":"Monitor super ultrawide curvo 1000R de 49 polegadas (5120x1440, equivalente a dois monitores QHD de 27\" lado a lado) e 240Hz.","image":"","specs":{"screen_size_inch":49,"panel_type":"VA","curvature":"1000R","resolution":"5120x1440","aspect_ratio":"32:9","refresh_rate_hz":240,"response_time_ms":1,"adaptive_sync":"FreeSync Premium Pro","inputs":"1x DisplayPort 1.4, 2x HDMI 2.1","vesa_mount":"100x100 mm","sim_setup_role":"Single Super Ultrawide Sim Racing Screen","width_mm":1147.6,"height_mm":537.2,"depth_mm":416.4,"site_oficial":"https://www.samsung.com/br/monitors/gaming/odyssey-g9-g95c-49-inch-240hz-curved-dual-qhd-ls49cg954slxzd/","status":"atual","subcategoria":"49\" Super Ultrawide 32:9 Curved Monitor"},"type":"real"},{"id":"sim-mon-samsung-odyssey-neo-g9-57","name":"Samsung Odyssey Neo G9 57\" Dual UHD 240Hz 1000R (LS57CG952NLXZD)","brand":"Samsung","model":"LS57CG952NLXZD","category":"ultrawide","description":"Monitor super ultrawide curvo 1000R de 57 polegadas Dual 4K (7680x2160) Quantum Mini-LED com DisplayPort 2.1 e 240Hz.","image":"","specs":{"screen_size_inch":57,"panel_type":"VA Quantum Mini-LED","curvature":"1000R","resolution":"7680x2160","aspect_ratio":"32:9","refresh_rate_hz":240,"response_time_ms":1,"inputs":"1x DisplayPort 2.1, 3x HDMI 2.1","vesa_mount":"100x100 mm","sim_setup_role":"Flagship Single Super Ultrawide Sim Racing Screen","width_mm":1327.5,"height_mm":601,"depth_mm":499.6,"site_oficial":"https://www.samsung.com/br/monitors/gaming/odyssey-neo-g9-g95nc-57-inch-240hz-curved-dual-uhd-ls57cg952nlxzd/","status":"atual","subcategoria":"57\" Dual 4K 32:9 Curved Monitor"},"type":"real"},{"id":"sim-mon-lg-ultragear-32gs60qc-b","name":"LG UltraGear 32GS60QC-B 31.5\" QHD 1000R 180Hz","brand":"LG","model":"32GS60QC-B.AWZM","category":"triple","description":"Monitor curvo 1000R de 31.5 polegadas 2560x1440 a 180Hz ideal para configurações Triple Screen.","image":"","specs":{"screen_size_inch":31.5,"panel_type":"VA","curvature":"1000R","resolution":"2560x1440","aspect_ratio":"16:9","refresh_rate_hz":180,"response_time_ms":1,"inputs":"1x DisplayPort 1.4, 2x HDMI 2.0","vesa_mount":"100x100 mm","sim_setup_role":"Triple Screen Setup (3x 32\" 1000R)","width_mm":700.5,"height_mm":508.2,"depth_mm":227.3,"site_oficial":"https://www.lg.com/br/monitores/monitores-gamer/32gs60qc-b/","status":"atual","subcategoria":"32\" Curved QHD Triple-Screen Monitor"},"type":"real"}]},"data/lojas.json":[{"id":"mercadolivre","nome":"Mercado Livre","busca":"https://lista.mercadolivre.com.br/{q}"},{"id":"amazon","nome":"Amazon","busca":"https://www.amazon.com.br/s?k={q}"},{"id":"kabum","nome":"KaBuM!","busca":"https://www.kabum.com.br/busca/{q}"},{"id":"pichau","nome":"Pichau","busca":"https://www.pichau.com.br/search?q={q}"},{"id":"terabyte","nome":"Terabyte","busca":"https://www.terabyteshop.com.br/busca?str={q}"}],"package.json":{"version":"0.2.0"}};
window.PCSR_MODULES = {
"backend/database/db.js": function (module, exports, require, process, __dirname) {
// SQLite nativo do Node (node:sqlite): nada para compilar.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'app.db');
if (DB_PATH !== ':memory:') fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON');
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

function checkConnection() {
  return db.prepare('SELECT 1 AS ok').get().ok === 1;
}

module.exports = { db, checkConnection };

},
"backend/database/seed.js": function (module, exports, require, process, __dirname) {
const { db } = require('./db');
const categories = require('../../data/categories.json');
const STORES = ['KaBuM!', 'Pichau', 'Terabyte', 'Amazon Brasil', 'Mercado Livre'];

// Pode rodar várias vezes: não duplica nada.
function seedBase() {
  const cat = db.prepare('INSERT OR IGNORE INTO categories (id, name, grp) VALUES (?, ?, ?)');
  for (const c of categories) cat.run(c.id, c.name, c.grp);
  const store = db.prepare('INSERT OR IGNORE INTO stores (name) VALUES (?)');
  for (const name of STORES) store.run(name);
}

module.exports = { seedBase };

if (require.main === module) {
  seedBase();
  const { syncBase } = require('../services/catalog');
  console.log(syncBase(require('../../data/catalogo.json').products));
}

},
"backend/utils/validate.js": function (module, exports, require, process, __dirname) {
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; this.expose = true; }
}
const fail = (message) => { throw new HttpError(400, message); };
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function text(value, field, max, required = false) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') fail(`${field}: deve ser texto.`);
  value = value.trim();
  if (required && !value) fail(`${field}: obrigatório.`);
  if (value.length > max) fail(`${field}: máximo de ${max} caracteres.`);
  return value;
}

function url(value, field) {
  const v = text(value, field, 500);
  if (v && !/^https?:\/\//i.test(v)) fail(`${field}: use um endereço http(s).`);
  return v;
}

function cents(value, field) {
  if (!Number.isSafeInteger(value) || value < 0) fail(`${field}: inteiro em centavos, 0 ou mais.`);
  return value;
}

// Especificações numéricas aceitam "750", "750 W" ou "8,5 Nm". O que não for número vira "sem dado".
const UNITS = { watts: 'w', recommended_psu_w: 'w', tdp_w: 'w', max_tdp_w: 'w', length_mm: 'mm', max_gpu_mm: 'mm',
  height_mm: 'mm', max_cooler_mm: 'mm', torque_nm: 'nm', max_torque_nm: 'nm', capacity_gb: 'gb', max_memory_gb: 'gb',
  modules: '', memory_slots: '', m2_slots: '', sata_ports: '', pcie_8pin: '', pcie_16pin: '', score: '' };
function num(value, unit = '') {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? value : undefined;
  if (typeof value !== 'string') return undefined;
  const match = value.trim().match(/^(\d+(?:[.,]\d+)?)\s*([a-z]*)$/i);
  if (!match || (match[2] && match[2].toLowerCase() !== unit)) return undefined;
  return Number(match[1].replace(',', '.'));
}

function product(input) {
  if (!isObject(input)) fail('Produto inválido.');
  const image = text(input.image, 'image', 500);
  if (image && !/^(https?:\/\/|assets\/)/i.test(image)) fail('image: use http(s) ou assets/.');
  const specs = input.specs ?? {};
  if (!isObject(specs) || Object.keys(specs).length > 50) fail('specs: objeto com até 50 itens.');
  for (const [k, v] of Object.entries(specs)) {
    if (k.length > 60 || !['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200 ||
        (typeof v === 'number' && !Number.isFinite(v))) {
      fail(`specs.${k.slice(0, 60)}: valor inválido.`);
    }
  }
  const clean = Object.fromEntries(Object.entries(specs).map(([k, value]) =>
    [k, Object.hasOwn(UNITS, k) ? num(value, UNITS[k]) ?? value : value]));
  if (!['real', 'referencia', 'personalizado'].includes(input.type)) {
    fail('type: use real, referencia ou personalizado.');
  }
  return {
    name: text(input.name, 'name', 150, true),
    brand: text(input.brand, 'brand', 80),
    model: text(input.model, 'model', 100),
    category: text(input.category, 'category', 40, true),
    description: text(input.description, 'description', 1000),
    image, specs: clean, type: input.type
  };
}

module.exports = { HttpError, fail, isObject, text, url, cents, product, num };

},
"backend/middleware/errors.js": function (module, exports, require, process, __dirname) {
function notFound(req, res) {
  res.status(404).json({ error: 'Rota não encontrada.' });
}

// O Express reconhece o tratador de erros pelos 4 parâmetros.
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.expose && err.status === status && err.type === undefined
      ? err.message
      : status === 413 ? 'Arquivo grande demais (máximo 1 MB).'
      : status < 500 ? 'Requisição inválida.' : 'Erro interno do servidor.'
  });
}

module.exports = { notFound, errorHandler };

},
"backend/router.js": function (module, exports, require, process, __dirname) {
// Roteador mínimo das rotas /api: usado pelo site (js/local-api.js) e pelos testes.
const errors = require('./middleware/errors');

function Router() {
  const routes = [];
  const add = (method) => (path, handler) => routes.push({ method, path, handler });
  return { routes, get: add('GET'), post: add('POST'), put: add('PUT'), delete: add('DELETE') };
}

const allRoutes = (system, catalog, builder) =>
  [['', system], ['', catalog], ['/builder', builder]]
    .flatMap(([prefix, router]) => router.routes.map((r) => ({ ...r, path: prefix + r.path })));

function dispatch(routes, url, options = {}) {
  const { pathname, searchParams } = new URL(url, 'http://local');
  const method = (options.method || 'GET').toUpperCase();
  const path = pathname.slice('/api'.length);
  let status = 200, body = null;
  const res = {
    status(code) { status = code; return res; },
    json(value) { body = JSON.stringify(value); return res; },
    end() { return res; }
  };
  const req = { params: {}, query: Object.fromEntries(searchParams), body: undefined };
  try {
    if (options.body) {
      try { req.body = JSON.parse(options.body); }
      catch { throw Object.assign(new Error('JSON'), { status: 400, type: 'entity.parse.failed' }); }
    }
    const route = routes.find((r) => {
      if (r.method !== method) return false;
      const names = [];
      const pattern = r.path.replace(/:(\w+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
      const match = path.match(new RegExp(`^${pattern}$`));
      if (match) names.forEach((n, i) => { req.params[n] = decodeURIComponent(match[i + 1]); });
      return !!match;
    });
    if (route) route.handler(req, res);
    else errors.notFound(req, res);
  } catch (error) { errors.errorHandler(error, req, res); }
  return { status, body: status === 204 ? null : body, method, path };
}

module.exports = { Router, allRoutes, dispatch };

},
"backend/services/catalog.js": function (module, exports, require, process, __dirname) {
const { db } = require('../database/db');
const v = require('../utils/validate');

const now = () => new Date().toISOString();
const log = (action, detail) =>
  db.prepare('INSERT INTO update_logs (action, detail, created_at) VALUES (?, ?, ?)').run(action, detail, now());

function transaction(fn) {
  db.exec('BEGIN');
  try { const result = fn(); db.exec('COMMIT'); return result; }
  catch (error) { db.exec('ROLLBACK'); throw error; }
}

const offersOf = (productId) => db.prepare(`
  SELECT o.id, o.product_id AS productId, s.name AS store, o.price_cents AS priceCents,
         o.freight_cents AS freightCents, o.url, o.updated_at AS updatedAt
  FROM offers o JOIN stores s ON s.id = o.store_id
  WHERE o.product_id = ? ORDER BY o.price_cents`).all(productId);

function full(row) {
  const specs = db.prepare('SELECT key, value FROM product_specs WHERE product_id = ?').all(row.id);
  const { category_id, dedupe_key, updated_at, ...rest } = row;
  return {
    ...rest, category: category_id, updatedAt: updated_at,
    specs: Object.fromEntries(specs.map((s) => [s.key, JSON.parse(s.value)])),
    offers: offersOf(row.id)
  };
}

function getProduct(id) {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(id));
  if (!row) throw new v.HttpError(404, 'Produto não encontrado.');
  return full(row);
}

// Sem frete informado, a ordenação considera só o preço do produto.
function listProducts({ q, category, sort } = {}) {
  const where = [], params = [];
  if (category) { where.push('category_id = ?'); params.push(String(category)); }
  let products = db.prepare(`SELECT * FROM products ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY name`)
    .all(...params).map(full);
  if (q) {
    // Todas as palavras, em nome, marca ou modelo, sem diferenciar acentos.
    const plain = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const terms = plain(String(q)).split(/\s+/).filter(Boolean);
    products = products.filter((p) => {
      const text = plain(`${p.name} ${p.brand} ${p.model}`);
      return terms.every((t) => text.includes(t));
    });
  }
  if (sort === 'price_asc' || sort === 'price_desc') {
    const dir = sort === 'price_asc' ? 1 : -1;
    products.sort((a, b) => {
      const x = a.offers[0]?.priceCents, y = b.offers[0]?.priceCents;
      if (x === undefined || y === undefined) return (x === undefined) - (y === undefined);
      return (x - y) * dir;
    });
  }
  return products;
}

// Cria (sem id) ou substitui (com id). Deve rodar dentro de uma transação.
function write(input, id) {
  const p = v.product(input);
  if (!db.prepare('SELECT 1 FROM categories WHERE id = ?').get(p.category)) v.fail('category: não existe.');
  const key = dedupeKey(p);
  const same = db.prepare('SELECT id FROM products WHERE dedupe_key = ?').get(key);
  if (same && same.id !== id) throw new v.HttpError(409, `Possível duplicata do produto ${same.id}.`);
  if (id && p.type === 'referencia' && offersOf(id).length) v.fail('type: produto com oferta não pode virar referência.');
  const values = [p.name, p.brand, p.model, p.category, p.description, p.image, p.type, key, now()];
  if (id) {
    db.prepare(`UPDATE products SET name=?, brand=?, model=?, category_id=?, description=?,
      image=?, type=?, dedupe_key=?, updated_at=? WHERE id=?`).run(...values, id);
    db.prepare('DELETE FROM product_specs WHERE product_id = ?').run(id);
  } else {
    id = Number(db.prepare(`INSERT INTO products (name, brand, model, category_id, description,
      image, type, dedupe_key, updated_at) VALUES (?,?,?,?,?,?,?,?,?)`).run(...values).lastInsertRowid);
  }
  const spec = db.prepare('INSERT INTO product_specs (product_id, key, value) VALUES (?, ?, ?)');
  for (const [k, value] of Object.entries(p.specs)) spec.run(id, k, JSON.stringify(value));
  return id;
}

function saveStore(input) {
  const name = v.text(input?.name, 'name', 80, true);
  db.prepare('INSERT OR IGNORE INTO stores (name) VALUES (?)').run(name);
  return db.prepare('SELECT id, name FROM stores WHERE name = ?').get(name);
}

// Uma oferta por produto e loja: enviar de novo atualiza e guarda o histórico.
function writeOffer(input) {
  if (!v.isObject(input)) v.fail('Oferta inválida.');
  const product = getProduct(input.productId);
  if (product.type === 'referencia') v.fail('Produto de referência não pode ter oferta.');
  const store = saveStore({ name: input.store });
  const price = v.cents(input.priceCents, 'priceCents');
  const freight = input.freightCents == null ? null : v.cents(input.freightCents, 'freightCents');
  const link = v.url(input.url, 'url');
  let date = now();
  if (input.updatedAt) {
    if (Number.isNaN(Date.parse(input.updatedAt))) v.fail('updatedAt: data inválida.');
    date = new Date(input.updatedAt).toISOString();
  }
  const old = product.offers.find((o) => o.store === store.name);
  db.prepare(`INSERT INTO offers (product_id, store_id, price_cents, freight_cents, url, updated_at)
    VALUES (?,?,?,?,?,?) ON CONFLICT (product_id, store_id) DO UPDATE SET
    price_cents=excluded.price_cents, freight_cents=excluded.freight_cents,
    url=excluded.url, updated_at=excluded.updated_at`)
    .run(product.id, store.id, price, freight, link, date);
  const offer = offersOf(product.id).find((o) => o.store === store.name);
  if (!old || old.priceCents !== price || old.freightCents !== freight) {
    db.prepare('INSERT INTO price_history (offer_id, price_cents, freight_cents, recorded_at) VALUES (?,?,?,?)')
      .run(offer.id, price, freight, date);
  }
  return offer;
}

const createProduct = (input) => transaction(() => getProduct(write(input)));
const updateProduct = (id, input) => transaction(() => getProduct(write(input, getProduct(id).id)));
const createOffer = (input) => transaction(() => writeOffer(input));

const priceHistory = (productId) => db.prepare(`
  SELECT s.name AS store, h.price_cents AS priceCents, h.freight_cents AS freightCents, h.recorded_at AS recordedAt
  FROM price_history h JOIN offers o ON o.id = h.offer_id JOIN stores s ON s.id = o.store_id
  WHERE o.product_id = ? ORDER BY h.id DESC LIMIT 50`).all(getProduct(productId).id);

function deleteOffer(id) {
  if (!db.prepare('SELECT 1 FROM offers WHERE id = ?').get(Number(id))) throw new v.HttpError(404, 'Oferta não encontrada.');
  db.prepare('DELETE FROM offers WHERE id = ?').run(Number(id));
  log('delete-offer', String(id));
}

function deleteProduct(id) {
  const p = getProduct(id);
  db.prepare('DELETE FROM products WHERE id = ?').run(p.id);
  log('delete', p.name);
}

// Aceita o formato interno e também o escrito à mão: nome da categoria, campos em português, preço em reais.
const plainText = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

function reais(value) {
  if (typeof value === 'string') {
    let t = value.replace(/R\$|\s/g, '');
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    value = t === '' ? NaN : Number(t);
  }
  if (!Number.isFinite(value) || value < 0) v.fail('preço: valor inválido.');
  return Math.round(value * 100);
}

function normalize(item) {
  if (!v.isObject(item)) return item;
  const pick = (o, ...keys) => keys.map((k) => o[k]).find((x) => x !== undefined && x !== null && x !== '');
  const offer = (o) => {
    if (!v.isObject(o)) return o;
    const price = pick(o, 'price', 'preco', 'preço'), freight = pick(o, 'freight', 'frete');
    return { ...o, store: pick(o, 'store', 'loja'),
      priceCents: o.priceCents ?? (price === undefined ? undefined : reais(price)),
      freightCents: o.freightCents ?? (freight === undefined ? null : reais(freight)),
      url: pick(o, 'url', 'link') };
  };
  const wanted = plainText(pick(item, 'category', 'categoria'));
  const category = db.prepare('SELECT id, name FROM categories').all()
    .find((c) => plainText(c.id) === wanted || plainText(c.name) === wanted);
  let offers = pick(item, 'offers', 'ofertas') ?? [];
  if (!Array.isArray(offers)) v.fail('offers: deve ser lista.');
  if (!offers.length && pick(item, 'price', 'preco', 'preço', 'priceCents') !== undefined) offers = [item];
  return {
    name: pick(item, 'name', 'nome'), brand: pick(item, 'brand', 'marca'), model: pick(item, 'model', 'modelo'),
    category: category?.id ?? pick(item, 'category', 'categoria'),
    description: pick(item, 'description', 'descricao', 'descrição'),
    image: pick(item, 'image', 'imagem'), type: ((t) => (t === 'produto' ? 'real' : t))(pick(item, 'type', 'tipo') ?? 'personalizado'),
    specs: pick(item, 'specs', 'especificacoes', 'especificações'), offers: offers.map(offer)
  };
}

const dedupeKey = (p) => [p.category, p.brand, p.name, p.model].join('|').toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ');

// Retrato do que a pessoa pode alterar, para saber se ela mexeu no produto.
const fingerprint = (p) => JSON.stringify([p.name, p.brand, p.model, p.category, p.description, p.image, p.type,
  Object.entries(p.specs).sort(([a], [b]) => a.localeCompare(b)),
  p.offers.map((o) => [o.store.toLowerCase(), o.priceCents, o.freightCents, o.url]).sort()]);

// Aplica o catálogo base sem sobrescrever o que é pessoal. base_items lembra o que já veio da base.
function syncBase(list) {
  const result = { added: 0, updated: 0, errors: [], renamed: [], changed: false };
  for (const item of Array.isArray(list) ? list : []) {
    try {
      transaction(() => {
        const source = JSON.stringify(item);
        const data = normalize(item);
        const p = v.product(data);
        const key = typeof item.id === 'string' && item.id ? 'id:' + item.id : dedupeKey(p);
        const seen = db.prepare('SELECT * FROM base_items WHERE key = ?').get(key);
        if (seen && seen.source === source) return;
        const row = seen
          ? db.prepare('SELECT * FROM products WHERE id = ?').get(seen.product_id)
          : db.prepare('SELECT * FROM products WHERE dedupe_key = ?').get(dedupeKey(p));
        const current = row && full(row);
        const apply = (id) => {
          const productId = write(data, id);
          for (const o of current?.offers ?? []) {
            if (!data.offers.some((n) => plainText(n.store) === plainText(o.store))) {
              db.prepare('DELETE FROM offers WHERE id = ?').run(o.id);
            }
          }
          for (const o of data.offers) writeOffer({ ...o, productId });
          return getProduct(productId);
        };
        let snapshot = seen?.snapshot ?? '', productId = seen?.product_id ?? current?.id;
        if (!seen && !current) {
          const created = apply();
          productId = created.id;
          snapshot = fingerprint(created);
          result.added++;
        } else if (seen && current && fingerprint(current) === snapshot) {
          const next = apply(current.id);
          snapshot = fingerprint(next);
          if (next.name !== current.name) result.renamed.push([next.id, current.name, next.name]);
          result.updated++;
        } else if (!seen) {
          // Já existia: adota sem alterar. Só recebe atualizações se for idêntico à base.
          const same = fingerprint(current) === fingerprint({ ...p,
            offers: data.offers.map((o) => ({ ...o, url: o.url ?? '' })) });
          snapshot = same ? fingerprint(current) : '';
        }
        db.prepare('INSERT OR REPLACE INTO base_items (key, product_id, source, snapshot) VALUES (?,?,?,?)')
          .run(key, productId, source, snapshot);
        result.changed = true;
      });
    } catch (error) {
      if (!error.expose) throw error;
      result.errors.push(`${item?.name ?? item?.nome ?? 'item'}: ${error.message}`);
    }
  }
  return result;
}

// Cada item entra inteiro ou não entra. Duplicatas são puladas, nunca sobrescritas.
function importProducts(list) {
  if (!Array.isArray(list) || list.length > 1000) v.fail('Envie "products" como lista de até 1000 itens.');
  const report = { imported: 0, duplicates: [], errors: [] };
  list.forEach((item, index) => {
    try {
      transaction(() => {
        const data = normalize(item);
        const productId = write(data);
        const offers = data.offers ?? [];
        for (const offer of offers) writeOffer({ ...offer, productId });
      });
      report.imported++;
    } catch (error) {
      if (!error.expose) throw error;
      const entry = { item: index + 1, name: String(item?.name ?? item?.nome ?? ''), message: error.message };
      (error.status === 409 ? report.duplicates : report.errors).push(entry);
    }
  });
  log('import', `${report.imported} importados`);
  return report;
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct,
  importProducts, syncBase, saveStore, createOffer, offersOf, deleteOffer, priceHistory };

},
"backend/services/compatibility.js": function (module, exports, require, process, __dirname) {
// Regras explícitas. Sem dado suficiente, o resultado é "nao_verificada".
const { num } = require('../utils/validate');
const has = (...v) => v.every((x) => x !== undefined && x !== '');
// Grafias equivalentes: "Micro-ATX" = "mATX", "Mini ITX" = "ITX".
const form = (v) => String(v).toUpperCase().replace(/[\s_-]/g, '').replace(/^(MICRO|U|µ)ATX$/, 'MATX').replace(/^MINIITX$/, 'ITX');
const list = (v) => String(v).split(',').map((x) => x.trim().toUpperCase()).filter(Boolean);
const drive = (v) => {
  const s = String(v ?? '').toUpperCase().replace(/\s/g, '');
  return /^(M\.?2|NVME)/.test(s) ? 'M.2' : /^SATA/.test(s) ? 'SATA' : '';
};
const same = (a, b) => String(a).trim().toUpperCase() === String(b).trim().toUpperCase();

// parts: { categoria: specs }
function check(parts) {
  const results = [];
  const add = (rule, ok, good, bad, missing) => results.push({
    rule, status: ok === null ? 'nao_verificada' : ok ? 'compativel' : 'incompativel',
    message: ok === null ? `Faltam dados: ${missing}.` : ok ? good : bad
  });
  const { cpu, motherboard: mb, ram, gpu, psu, case: box, cooler } = parts;
  // Compara números; sem número válido dos dois lados, fica "não verificada".
  const limit = (rule, a, b, unit, good, bad, missing) => {
    const x = num(a, unit), y = num(b, unit);
    add(rule, x === undefined || y === undefined ? null : x <= y, good, bad(x, y), missing);
  };

  if (cpu && mb) add('Socket', has(cpu.socket, mb.socket) ? same(cpu.socket, mb.socket) : null,
    `Processador e placa-mãe usam ${mb.socket}.`, `Processador ${cpu.socket}, placa-mãe ${mb.socket}.`, 'socket');
  if (ram && mb) add('Memória', has(ram.memory_type, mb.memory_type) ? same(ram.memory_type, mb.memory_type) : null,
    `Memória e placa-mãe são ${mb.memory_type}.`, `Memória ${ram.memory_type}, placa-mãe ${mb.memory_type}.`, 'memory_type');
  if (mb && box) add('Formato', has(mb.form_factor, box.form_factors) ? list(box.form_factors).map(form).includes(form(mb.form_factor)) : null,
    `O gabinete aceita ${mb.form_factor}.`, `O gabinete não aceita ${mb.form_factor}.`, 'form_factor e form_factors');
  if (gpu && box) limit('Tamanho da placa de vídeo', gpu.length_mm, box.max_gpu_mm, 'mm',
    'A placa de vídeo cabe no gabinete.', (x, y) => `Placa de ${x} mm, limite de ${y} mm.`, 'length_mm e max_gpu_mm');
  // Regras opcionais: só aparecem quando algum dos lados informa o dado.
  const optional = (a, b) => has(a) || has(b);
  if (ram && mb && optional(ram.capacity_gb && mb.max_memory_gb, mb.max_memory_gb)) limit('Capacidade de memória', ram.capacity_gb, mb.max_memory_gb, 'gb',
    'A placa-mãe aceita essa capacidade de memória.', (x, y) => `Memória de ${x} GB, a placa-mãe aceita até ${y} GB.`, 'capacity_gb e max_memory_gb');
  if (ram && mb && optional(ram.modules && mb.memory_slots)) limit('Encaixes de memória', ram.modules, mb.memory_slots, '',
    'Há encaixes para todos os módulos de memória.', (x, y) => `${x} módulos para ${y} encaixes.`, 'modules e memory_slots');
  if (cpu && cooler && optional(cooler.max_tdp_w)) limit('Capacidade do cooler', cpu.tdp_w, cooler.max_tdp_w, 'w',
    'O cooler dá conta do TDP do processador.', (x, y) => `Processador de ${x} W, cooler indicado até ${y} W.`, 'tdp_w e max_tdp_w');
  if (cpu && gpu && psu && optional(gpu.tdp_w)) {
    const a = num(cpu.tdp_w, 'w'), b = num(gpu.tdp_w, 'w'), w = num(psu.watts, 'w');
    const draw = a === undefined || b === undefined ? undefined : a + b + 100;
    add('Consumo estimado', draw === undefined || w === undefined ? null : w >= draw,
      `Consumo estimado de ${draw} W (processador + placa de vídeo + 100 W para o resto); fonte de ${w} W.${w < draw * 1.2 ? ' A folga é menor que 20%.' : ''}`,
      `Consumo estimado de ${draw} W para uma fonte de ${w} W.`, 'tdp_w e watts');
  }
  if (gpu && psu) {
    limit('Potência da fonte', gpu.recommended_psu_w, psu.watts, 'w', 'A fonte atende a potência recomendada para a placa de vídeo.',
      (x, y) => `Fonte de ${y} W, recomendado ${x} W.`, 'watts e recommended_psu_w');
    const keys = ['pcie_8pin', 'pcie_16pin'];
    const known = keys.every((k) => num(gpu[k]) !== undefined && num(psu[k]) !== undefined);
    add('Conectores da fonte', known ? keys.every((k) => num(psu[k]) >= num(gpu[k])) : null,
      'A fonte tem os conectores que a placa de vídeo pede.',
      'A fonte não tem conectores suficientes para a placa de vídeo.', 'pcie_8pin e pcie_16pin');
  }
  if (cpu && cooler) add('Cooler e processador', has(cpu.socket, cooler.sockets) ? list(cooler.sockets).includes(String(cpu.socket).toUpperCase()) : null,
    `O cooler suporta ${cpu.socket}.`, `O cooler não lista o socket ${cpu.socket}.`, 'sockets');
  if (cooler && box) limit('Altura do cooler', cooler.height_mm, box.max_cooler_mm, 'mm', 'O cooler cabe no gabinete.',
    (x, y) => `Cooler de ${x} mm, limite de ${y} mm.`, 'height_mm e max_cooler_mm (radiadores não são verificados)');

  const drives = [parts.ssd, parts.storage].filter(Boolean);
  if (mb && drives.length) {
    const count = (kind) => drives.filter((d) => drive(d.interface) === kind).length;
    const known = drives.every((d) => drive(d.interface)) &&
      (!count('M.2') || num(mb.m2_slots) !== undefined) && (!count('SATA') || num(mb.sata_ports) !== undefined);
    add('Armazenamento', known ? count('M.2') <= (num(mb.m2_slots) ?? 0) && count('SATA') <= (num(mb.sata_ports) ?? 0) : null,
      'A placa-mãe tem encaixes para o armazenamento.', 'Faltam encaixes na placa-mãe.', 'interface, m2_slots e sata_ports');
  }
  const bases = [parts['base-dd'], parts['base-belt-gear']].filter(Boolean);
  if (bases.length > 1) add('Base do volante', false, '', 'Há duas bases selecionadas; escolha só uma.');
  if (parts.pedals && parts['pedals-loadcell']) add('Pedais', false, '', 'Há dois conjuntos de pedais selecionados; escolha só um.');
  const base = bases.length === 1 ? bases[0] : null, { wheel, cockpit } = parts;
  if (base && wheel) add('Encaixe do volante', has(base.quick_release, wheel.quick_release) ? same(base.quick_release, wheel.quick_release) : null,
    'Volante e base usam o mesmo encaixe.', 'Volante e base usam encaixes diferentes.', 'quick_release');
  if (base && cockpit) limit('Torque no cockpit', base.torque_nm, cockpit.max_torque_nm, 'nm', 'O cockpit suporta o torque da base.',
    (x, y) => `Base de ${x} Nm, cockpit suporta ${y} Nm.`, 'torque_nm e max_torque_nm');
  return results;
}

module.exports = { check };

},
"backend/services/recommend.js": function (module, exports, require, process, __dirname) {
// Recomendação: entre as montagens compatíveis que cabem no orçamento, procura a de maior valor.
// Cada categoria tem uma fatia de referência do orçamento; gastar além dela rende cada vez menos.
const { check } = require('./compatibility');
const { num } = require('../utils/validate');

const LEVELS = ['basico', 'intermediario', 'avancado', 'entusiasta', 'profissional'];
const levelOf = (v) => LEVELS.indexOf(String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase());
// Itens que o simulador apenas recomenda: entram só se couberem no orçamento.
const extrasFor = (modality, cockpit) => [
  ...(['rally', 'drift', 'stock'].includes(modality) ? [['shifter', 3]] : []),
  ...(['rally', 'drift'].includes(modality) ? [['handbrake', 2]] : []),
  ...(cockpit === 'modular' ? [['seat', 3], ['mount', 2]] : [])];

// [categorias, fatia de referência dentro do grupo]
const PC = [['cpu', 20], ['gpu', 36], ['motherboard', 11], ['ram', 8], ['ssd', 7], ['psu', 7], ['case', 5], ['monitor', 14]];
const SIM = [['base-dd,base-belt-gear', 32], ['wheel', 13], ['pedals,pedals-loadcell', 22], ['cockpit', 18]];
// Multiplicadores de cada estratégia.
const BOOST = {
  desempenho: { gpu: 1.5, cpu: 1.3 },
  simulacao: { sim: 1.6, monitor: 1.3 }
};
const NOTES = {
  auto: 'Automático: o orçamento é dividido pela importância de cada peça (placa de vídeo e processador primeiro no PC; base e pedais no simulador).',
  desempenho: 'Desempenho: processador e placa de vídeo recebem uma fatia maior.',
  equilibrio: 'Equilíbrio: PC e simulador recebem fatias iguais do orçamento.',
  simulacao: 'Simulação: equipamentos do simulador e monitor recebem uma fatia maior.'
};

function slotsFor(type, cockpit) {
  const slots = [];
  const add = (grp, list) => list.forEach(([cats, weight]) => slots.push({ grp, cats: cats.split(','), weight }));
  if (type !== 'sim') add('pc', PC);
  if (type !== 'pc') add('sim', SIM.filter(([c]) => c !== 'cockpit' || cockpit !== 'personalizado'));
  if (type === 'sim') add('sim', [['ultrawide,triple,vr', 16]]);
  return slots;
}

// Mesmas regras do configurador. Itens repetidos na categoria também são conferidos.
function violations(kept, picks) {
  const list = [...kept, ...picks.filter((p) => p && !p.none)];
  const parts = Object.fromEntries(list.map((c) => [c.category, c.specs]));
  const results = check(parts);
  for (const c of list) {
    if (parts[c.category] !== c.specs) results.push(...check({ ...parts, [c.category]: c.specs }));
  }
  return results;
}
const incompatible = (results) => results.filter((r) => r.status === 'incompativel');
const compatible = (kept, picks) => !incompatible(violations(kept, picks)).length;
const messages = (results) => [...new Set(results.map((r) => `${r.rule}: ${r.message}`))];
const priced = (products, cats) => products
  .filter((p) => cats.includes(p.category) && p.offers.length && p.type !== 'referencia')
  .map((p) => ({ productId: p.id, name: p.name, category: p.category, specs: p.specs, priceCents: p.offers[0].priceCents }))
  .sort((a, b) => a.priceCents - b.priceCents);

const scoreOf = (o) => { const n = num(o.specs.score); return n > 0 && n <= 100 ? n : 0; };

// Valor de cada opção, de 0 a ~1,3. Com "score" (2 ou mais na categoria), vale o desempenho; quem não tem
// nota recebe uma estimada pelo preço. Sem notas, o preço é comparado à fatia da categoria: até ela
// o ganho é alto, acima dela é pequeno (um gabinete caro não passa na frente de uma placa de vídeo).
function rate(options, target) {
  const scored = options.filter((o) => scoreOf(o)).sort((a, b) => a.priceCents - b.priceCents);
  if (scored.length < 2) {
    for (const o of options) {
      const x = o.priceCents / Math.max(target, 1);
      o.utility = x <= 1 ? Math.sqrt(x) : 1 + 0.15 * Math.min(Math.sqrt(x - 1), 2);
    }
    return false;
  }
  const estimate = (price) => {
    const high = scored.findIndex((o) => o.priceCents >= price);
    if (high === 0) return scoreOf(scored[0]) * price / Math.max(scored[0].priceCents, 1);
    if (high < 0) return scoreOf(scored[scored.length - 1]);
    const a = scored[high - 1], b = scored[high];
    return scoreOf(a) + (scoreOf(b) - scoreOf(a)) * (price - a.priceCents) / Math.max(b.priceCents - a.priceCents, 1);
  };
  for (const o of options) o.utility = Math.sqrt((scoreOf(o) || estimate(o.priceCents)) / 100) * 1.15;
  return true;
}

// Processador e placa de vídeo muito desiguais (mais de 25 pontos) perdem valor.
function bottleneck(kept, picks) {
  const list = [...kept, ...picks.filter(Boolean)];
  const a = list.find((c) => c.category === 'cpu'), b = list.find((c) => c.category === 'gpu');
  if (!a || !b || !scoreOf(a) || !scoreOf(b)) return 0;
  return Math.max(0, Math.abs(scoreOf(a) - scoreOf(b)) - 25) / 100 * 0.4;
}

// Maior valor dentro do limite: trocas simples e em par (ex.: processador + placa-mãe) e depois
// busca com poda. Devolve se a busca foi completa (resultado comprovadamente o melhor).
function optimize(slots, kept, start, limit) {
  // Entre valores iguais, prefere menos dados faltando e menor preço.
  const worth = (picks) => {
    const found = violations(kept, picks);
    if (incompatible(found).length) return -Infinity;
    return picks.reduce((s, p, i) => s + slots[i].weight * p.utility, 0) - bottleneck(kept, picks) -
      0.002 * found.filter((r) => r.status === 'nao_verificada').length;
  };
  const costOf = (picks) => picks.reduce((s, p) => s + p.priceCents, 0);
  let best = start.slice(), bestValue = worth(best), bestCost = costOf(best), checks = 0;
  const consider = (picks) => {
    const cost = costOf(picks);
    if (cost > limit || checks > 120000) return false;
    checks++;
    const value = worth(picks);
    if (value > bestValue + 1e-9 || (value > bestValue - 1e-9 && cost < bestCost)) {
      best = picks.slice(); bestValue = value; bestCost = cost;
      return true;
    }
    return false;
  };
  const gain = (i, o) => slots[i].weight * (o.utility - best[i].utility);
  for (let improved = true; improved;) {
    improved = false;
    for (let i = 0; i < slots.length; i++) {
      for (const o of slots[i].options) {
        const next = best.slice(); next[i] = o;
        if (consider(next)) improved = true;
      }
    }
    if (improved) continue;
    for (let i = 0; i < slots.length && !improved; i++) {
      for (let j = i + 1; j < slots.length && !improved; j++) {
        for (const a of slots[i].options) {
          for (const b of slots[j].options) {
            if (gain(i, a) + gain(j, b) <= 0) continue;
            const next = best.slice(); next[i] = a; next[j] = b;
            if (consider(next)) improved = true;
          }
        }
      }
    }
  }

  // Limite superior: cada troca da fronteira custo x valor, da mais rentável à menos.
  const order = slots.map((_, i) => i).sort((a, b) => slots[b].weight - slots[a].weight);
  const steps = [], floor = [], base = [];
  order.forEach((i, depth) => {
    const points = slots[i].options.map((o) => [o.priceCents, slots[i].weight * o.utility])
      .sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const hull = [points[0]];
    for (const p of points.slice(1)) {
      if (p[1] <= hull[hull.length - 1][1]) continue;
      while (hull.length > 1) {
        const [x1, y1] = hull[hull.length - 2], [x2, y2] = hull[hull.length - 1];
        if ((y2 - y1) * (p[0] - x1) <= (p[1] - y1) * (x2 - x1)) hull.pop(); else break;
      }
      hull.push(p);
    }
    floor[depth] = hull[0][0];
    base[depth] = hull[0][1];
    for (let k = 1; k < hull.length; k++) steps.push({ depth, cost: hull[k][0] - hull[k - 1][0], value: hull[k][1] - hull[k - 1][1] });
  });
  steps.sort((a, b) => b.value / Math.max(b.cost, 1) - a.value / Math.max(a.cost, 1));
  const bound = (depth, left) => {
    let value = 0;
    for (let d = depth; d < order.length; d++) { left -= floor[d]; value += base[d]; }
    if (left < 0) return -Infinity;
    for (const step of steps) {
      if (step.depth < depth) continue;
      if (step.cost > left) return value + step.value * left / step.cost;
      left -= step.cost; value += step.value;
    }
    return value;
  };
  const picks = new Array(slots.length);
  let nodes = 0, complete = true;
  const walk = (depth, cost, value) => {
    if (depth === order.length) { consider(picks); return; }
    const i = order[depth];
    for (const option of slots[i].ranked) {
      if (++nodes > 60000 || checks > 120000) { complete = false; return; }
      const total = cost + option.priceCents, sum = value + slots[i].weight * option.utility;
      if (total > limit || sum + bound(depth + 1, limit - total) <= bestValue + 1e-9) continue;
      picks[i] = option;
      if (compatible(kept, picks)) walk(depth + 1, total, sum);
      picks[i] = undefined;
    }
  };
  walk(0, 0, 0);
  return { picks: best, complete };
}

// current: peças do projeto. Só as com keep === false podem ser substituídas.
function recommend(products, { type, cockpit, modality, level, strategy = 'auto', budgetCents, current = [] }) {
  const all = slotsFor(type, cockpit);
  const kept = current.filter((c) => c.keep !== false);
  // Peça desmarcada que não terá substituta continua no projeto, então também vale como mantida.
  for (;;) {
    const open = all.filter((slot) => !kept.some((k) => slot.cats.includes(k.category)) && priced(products, slot.cats).length);
    const stay = current.filter((c) => !kept.includes(c) && !open.some((slot) => slot.cats.includes(c.category)));
    if (!stay.length) break;
    kept.push(...stay);
  }

  const extras = type === 'pc' ? [] : extrasFor(modality, cockpit)
    .filter(([c]) => !current.some((i) => i.category === c));
  const missing = [], blocked = [], slots = [], above = [];
  const fail = (message) => ({ ok: false, missing, message });
  const conflicts = incompatible(violations(kept, []));
  if (conflicts.length) {
    return fail(`As peças mantidas já são incompatíveis entre si. ${messages(conflicts).join(' ')} Desmarque uma delas.`);
  }
  for (const slot of all) {
    if (kept.some((k) => slot.cats.includes(k.category))) continue;
    const options = priced(products, slot.cats);
    if (!options.length) { missing.push(slot.cats.join(' ou ')); continue; }
    let fitting = options.filter((o) => compatible(kept, [o]));
    if (!fitting.length) blocked.push(slot.cats.join(' ou '));
    // Nível do simulador é um teto; se nada couber nele, considera os de cima e avisa.
    const max = levelOf(level);
    if (slot.grp === 'sim' && max >= 0 && fitting.length) {
      const within = fitting.filter((o) => levelOf(o.specs.level) <= max);
      if (within.length) fitting = within; else above.push(slot.cats.join(' ou '));
    }
    slots.push({ ...slot, options: fitting });
  }
  for (const [category, weight] of extras) {
    const options = priced(products, [category]).filter((o) => compatible(kept, [o]));
    if (!options.length) continue;
    const none = { none: true, category: '', specs: {}, priceCents: 0, utility: 0 };
    slots.push({ grp: 'sim', cats: [category], weight, options: [none, ...options] });
  }
  if (blocked.length) return fail(`Não há opção compatível com as peças mantidas para: ${blocked.join(', ')}.`);

  // Combinação compatível mais barata (opções em ordem de preço, com poda).
  const rest = slots.map((_, i) => slots.slice(i).reduce((s, slot) => s + slot.options[0].priceCents, 0)).concat(0);
  let cheapest = null, cheapestCost = Infinity, tries = 0;
  const trial = [];
  const walk = (i, cost) => {
    if (i === slots.length) { cheapest = trial.slice(0, i); cheapestCost = cost; return; }
    for (const option of slots[i].options) {
      if (cost + option.priceCents + rest[i + 1] >= cheapestCost || ++tries > 20000) return;
      trial[i] = option;
      if (compatible(kept, trial.slice(0, i + 1))) walk(i + 1, cost + option.priceCents);
    }
  };
  walk(0, 0);
  if (!cheapest) {
    return fail(tries > 20000 ? 'A busca atingiu o limite sem achar uma combinação compatível.'
      : 'Não há combinação compatível com os produtos cadastrados e as peças mantidas.');
  }

  const keptCents = kept.reduce((s, k) => s + k.priceCents, 0);

  // Fatia de cada categoria: PC e simulador dividem o orçamento (60/40, ou 50/50 em Equilíbrio).
  const boost = (slot) => BOOST[strategy]?.[slot.cats[0]] ?? BOOST[strategy]?.[slot.grp] ?? 1;
  const extraWeight = { shifter: 7, handbrake: 4, seat: 7, mount: 4 };
  const groups = type === 'ambos' ? (strategy === 'equilibrio' ? { pc: 0.5, sim: 0.5 } : { pc: 0.6, sim: 0.4 }) : { pc: 1, sim: 1 };
  if (type === 'ambos' && strategy === 'simulacao') Object.assign(groups, { pc: 0.5, sim: 0.5 });
  const sumOf = (grp) => all.filter((s) => s.grp === grp).reduce((s, slot) => s + slot.weight * boost(slot), 0);
  const byPrice = [];
  for (const slot of slots) {
    const extra = slot.options[0].none;
    const share = groups[slot.grp] * (extra ? extraWeight[slot.cats[0]] : slot.weight) * boost(slot) / sumOf(slot.grp);
    slot.weight = share;
    const options = slot.options.filter((o) => !o.none);
    if (!rate(options, share * budgetCents) && options.length > 1) byPrice.push(slot.cats.join(' ou '));
    slot.ranked = slot.options.slice().sort((a, b) => b.utility - a.utility || a.priceCents - b.priceCents);
  }

  const minimumCents = keptCents + cheapest.reduce((s, p) => s + p.priceCents, 0);
  const { picks, complete } = minimumCents <= budgetCents
    ? optimize(slots, kept, cheapest, budgetCents - keptCents)
    : { picks: cheapest, complete: true };
  const total = () => keptCents + picks.reduce((s, p) => s + p.priceCents, 0);
  const spent = (grp) => picks.reduce((s, p, i) => s + (slots[i].grp === grp ? p.priceCents : 0), 0);

  return {
    ok: true, missing, above, byPrice, complete, note: NOTES[strategy], minimumCents, totalCents: total(), reservedCents: keptCents,
    shortfallCents: Math.max(0, total() - budgetCents),
    pcCents: spent('pc'), simCents: spent('sim'),
    items: picks.filter((p) => !p.none).map(({ productId, name, category, priceCents }) => ({ productId, name, category, priceCents })),
    replaces: slots.filter((_, i) => !picks[i].none).flatMap((s) => s.cats),
    keptCount: kept.length, unpriced: kept.filter((k) => !k.priceCents).length,
    unverified: messages(violations(kept, picks).filter((r) => r.status === 'nao_verificada'))
  };
}

module.exports = { recommend };

},
"backend/services/performance.js": function (module, exports, require, process, __dirname) {
// Só usa dados cadastrados: specs.score (0 a 100) e specs como "fps_Jogo_1080p" na placa de vídeo.
const { num } = require('../utils/validate');
const score = (v) => { const n = num(v); return n > 0 && n <= 100 ? n : 0; };
function performance(cpu, gpu) {
  const a = score(cpu?.score), b = score(gpu?.score);
  const lines = [];
  if (a > 0 && b > 0) {
    lines.push(`Pontuação estimada: ${Math.round(a * 0.4 + b * 0.6)}/100 (40% processador, 60% placa de vídeo).`);
    lines.push(Math.abs(a - b) > 25
      ? `Possível gargalo: ${a < b ? 'processador' : 'placa de vídeo'} bem abaixo do outro componente.`
      : 'Processador e placa de vídeo com notas próximas.');
  } else lines.push('Sem pontuação: cadastre "score" (0 a 100) no processador e na placa de vídeo.');
  const fps = Object.entries(gpu ?? {}).filter(([k]) => k.startsWith('fps_'));
  for (const [key, value] of fps) lines.push(`FPS de referência, ${key.slice(4).replace(/_/g, ' ')}: ${value} (dado cadastrado, não é garantia).`);
  if (!fps.length) lines.push('Sem dados de FPS para a placa de vídeo escolhida.');
  return lines;
}

module.exports = { performance };

},
"backend/routes/system.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { checkConnection } = require('../database/db');
const { version } = require('../../package.json');

const router = Router();

router.get('/health', (req, res) => {
  checkConnection(); // se falhar, o tratador de erros responde 500
  res.json({ status: 'ok', database: 'ok' });
});

router.get('/version', (req, res) => res.json({ version }));

module.exports = router;

},
"backend/routes/catalog.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { db } = require('../database/db');
const c = require('../services/catalog');

const router = Router();

router.get('/categories', (req, res) =>
  res.json(db.prepare('SELECT id, name, grp FROM categories ORDER BY grp, name').all()));
router.get('/stores', (req, res) =>
  res.json(db.prepare('SELECT id, name FROM stores ORDER BY name').all()));
router.post('/stores', (req, res) => res.status(201).json(c.saveStore(req.body)));

router.get('/offers', (req, res) =>
  res.json(c.listProducts().flatMap((p) => p.offers)));
router.get('/offers/:productId', (req, res) => res.json(c.getProduct(req.params.productId).offers));
router.post('/offers', (req, res) => res.status(201).json(c.createOffer(req.body)));

router.delete('/offers/:id', (req, res) => { c.deleteOffer(req.params.id); res.status(204).end(); });
router.get('/history/:productId', (req, res) => res.json(c.priceHistory(req.params.productId)));

router.get('/products/export', (req, res) => res.json({ version: 1, products: c.listProducts() }));
router.post('/products/import', (req, res) => res.json(c.importProducts(req.body?.products)));

router.get('/products', (req, res) => res.json(c.listProducts(req.query)));
router.get('/products/:id', (req, res) => res.json(c.getProduct(req.params.id)));
router.post('/products', (req, res) => res.status(201).json(c.createProduct(req.body)));
router.put('/products/:id', (req, res) => res.json(c.updateProduct(req.params.id, req.body)));
router.delete('/products/:id', (req, res) => { c.deleteProduct(req.params.id); res.status(204).end(); });

module.exports = router;

},
"backend/routes/builder.js": function (module, exports, require, process, __dirname) {
const { Router } = require('../router');
const { getProduct, listProducts } = require('../services/catalog');
const { check } = require('../services/compatibility');
const { recommend } = require('../services/recommend');
const { performance } = require('../services/performance');
const v = require('../utils/validate');

const router = Router();

router.post('/compatibility', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const parts = {}, unknown = [];
  for (const item of items) {
    let product;
    try { product = getProduct(item?.productId); } catch (error) { if (error.status !== 404) throw error; }
    // O id pode apontar para outro item em um projeto importado: confere o nome.
    if (product && product.name === item.name) parts[product.category] = product.specs;
    else unknown.push({ rule: 'Catálogo', status: 'nao_verificada',
      message: `${String(item?.name).slice(0, 150)}: não está neste catálogo.` });
  }
  res.json([...check(parts), ...unknown]);
});

router.post('/recommend', (req, res) => {
  const b = req.body ?? {};
  if (!['pc', 'sim', 'ambos'].includes(b.type)) v.fail('type inválido.');
  if (!v.cents(b.budgetCents, 'budgetCents')) v.fail('Defina um orçamento maior que zero.');
  const items = b.items ?? [];
  if (!Array.isArray(items) || items.length > 200) v.fail('Envie "items" como lista.');
  const products = listProducts(), unknown = [];
  const current = items.map((item) => {
    const name = v.text(item?.name, 'name', 150, true);
    const category = v.text(item.category, 'category', 40);
    // Mesmo cuidado da rota de compatibilidade: id, nome e categoria precisam bater.
    const found = products.find((p) => p.id === item.productId && p.name === name && p.category === category);
    if (!found) unknown.push(`${name}: não está neste catálogo, compatibilidade não verificada.`);
    return { name, category, specs: found?.specs ?? {}, keep: item.keep !== false,
      priceCents: v.cents(item.priceCents ?? 0, 'priceCents') };
  });
  const result = recommend(products, { ...b, current });
  if (result.ok) result.unverified.push(...unknown);
  res.json(result);
});

// Marca, antes de escolher, quais produtos entrariam em conflito com o que já está montado.
router.post('/options', (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length > 100) v.fail('Envie "items" como lista.');
  const products = listProducts();
  const chosen = items.map((i) => products.find((p) => p.id === i?.productId && p.name === i.name)).filter(Boolean);
  const bad = (parts) => check(parts).filter((r) => r.status === 'incompativel').map((r) => `${r.rule}: ${r.message}`);
  const result = {};
  for (const product of products) {
    const others = Object.fromEntries(chosen.filter((p) => p.category !== product.category).map((p) => [p.category, p.specs]));
    const before = bad(others);
    const found = bad({ ...others, [product.category]: product.specs }).filter((m) => !before.includes(m));
    if (found.length) result[product.id] = found.join(' ');
  }
  res.json(result);
});

router.post('/performance', (req, res) => {
  const items = Array.isArray(req.body?.items) ? req.body.items.slice(0, 100) : [];
  const specs = (category) => {
    const item = items.find((i) => i?.category === category);
    if (!item) return undefined;
    try {
      const product = getProduct(item.productId);
      return product.name === item.name ? product.specs : undefined;
    } catch (error) { if (error.status !== 404) throw error; return undefined; }
  };
  res.json(performance(specs('cpu'), specs('gpu')));
});

module.exports = router;

}
};
