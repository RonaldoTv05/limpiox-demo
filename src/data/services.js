export const SERVICES_DATA = [
    {
        id: 'colchones',
        name: 'Lavado de Colchones',
        shortName: 'Colchones',
        tagline: 'Especialidad principal LIMPIOX · Vapor KCR® >140 °C',
        icon: '/images/iconos/servicio-lavado-colchones.png',
        secondaryIcon: '/images/iconos/servicio-desinfeccion-colchones.png',
        visualAsset: '/images/servicios/colchon-antes-ahora.avif',
        visualAlt: 'Resultado real Antes y Ahora del lavado profundo de colchón LIMPIOX',
        serviceTypesTitle: 'Tipos de servicio disponibles en Colchones:',
        serviceTypes: [
            {
                name: 'Servicio Desinféx (100% en seco)',
                badge: 'Higiene en seco',
                description:
                    'Desinfección profunda 100% en seco orientada a eliminar ácaros, polvo retenido y bacterias para prevenir alergias respiratorias. Este servicio no elimina manchas.',
            },
            {
                name: 'Lavado Profundo Premium',
                badge: 'Limpieza integral',
                description:
                    'Lavado profundo + sistema quita manchas + desinfección con Vapor KCR® (>140 °C) + secado total al 100% en pocas horas.',
            },
        ],
        quoteBoxTitle: 'Servicio a domicilio totalmente gratuito',
        quoteBoxText:
            'El presupuesto se confirma según la modalidad (Desinféx o Lavado Profundo Premium), tamaño y cantidad de colchones. Consulta nuestras promociones vigentes.',
        summary:
            'Higiene profunda a domicilio para colchones, orientada a retirar polvo acumulado, manchas, bacterias, ácaros y malos olores que una aspiradora doméstica no logra extraer. Utiliza tratamiento de secado rápido con leve perfumado para devolver un acabado higiénico y confortable.',
        materials: [
            'Colchones de todas las plazas (1.5, 2 plazas, Queen y King) y box tarimas.',
            'Nuestros técnicos evalúan previamente el estado del tapiz en tu domicilio antes de iniciar.',
        ],
        dirtProblems: [
            'Polvo retenido en profundidad',
            'Manchas orgánicas y derrames',
            'Ácaros y alérgenos respiratorios',
            'Bacterias y microorganismos',
            'Malos olores persistentes',
        ],
        steps: [
            {
                title: 'Lavado profundo',
                detail: 'Extracción de suciedad interna inaccesible para una aspiradora doméstica.',
            },
            {
                title: 'Sistema quita manchas',
                detail: 'Tratamiento focalizado sobre manchas (en modalidad Lavado Profundo Premium).',
            },
            {
                title: 'Desinfección térmica',
                detail: 'Higienización con Vapor KCR® superior a 140 °C sin dañar el tapiz.',
            },
            {
                title: 'Tratamiento anti-ácaros',
                detail: 'Neutralización de ácaros asociados a alergias como asma y rinitis.',
            },
            {
                title: 'Desodorización y secado',
                detail: 'Aroma suave y secado al 100% en el servicio Premium (o 8–12 h en estándar).',
            },
        ],
        benefits: [
            'Reduce el riesgo de alergias y ayuda a prevenir afecciones como asma y rinitis.',
            'Resultados visibles en pocas horas con atención a domicilio totalmente gratuita.',
            'Disponible en versión 100% en seco (Desinféx) o lavado completo con desmanchado (Premium).',
            'Acabado higiénico, renovado y con aroma agradable.',
        ],
        specialCare: [
            'Las manchas se eliminan o atenúan según antigüedad, complejidad y estado del tapiz del colchón.',
            'Si no se elige la modalidad de secado al 100% (Premium), queda entre 10% y 20% de humedad residual que seca en 8 a 12 horas.',
        ],
        clientNotes: [
            'El tiempo de trabajo varía en pocas horas según el tamaño, suciedad y cantidad de colchones.',
            'Aplica para las promociones vigentes hasta el 15/12/2026 (30% en 2.º colchón, 3x2 en Premium y Box Tarima gratis en King).',
            'Pago al finalizar el servicio (efectivo, Yape, Plin, transferencia y tarjetas sin recargo).',
        ],
        quotePlaceholder: 'Ej: 2 colchones Queen (Lavado Profundo Premium)',
    },
    {
        id: 'muebles',
        name: 'Lavado de Muebles',
        shortName: 'Muebles',
        tagline: 'Tapicería a domicilio · Desmanchado y secado configurable',
        icon: '/images/iconos/servicio-tapiceria-general.png',
        visualAsset: '/images/servicios/apoyo-muebles-sofa.webp',
        visualAlt: 'Técnico realizando extracción y lavado profundo de sofá seccional a domicilio',
        quoteBoxTitle: 'Cotización según variedad y cantidad',
        quoteBoxText:
            'La cotización depende de la variedad y cantidad de muebles a lavar; ¡por variedad o cantidad puede aplicar un descuento! Además, nuestro servicio a domicilio es totalmente gratuito.',
        summary:
            'Limpieza profunda, desmanchado, desinfección y desodorización a domicilio para tapicerías de hogares, oficinas y empresas. Ayuda a recuperar color y brillo natural del mobiliario y neutraliza olores persistentes, abarcando también butacas de auditorio, sillas de comedor y artículos de bebé.',
        materials: [
            'Tejidos de algodón, gamuza, microfibra, cuero y otros textiles de tapicería.',
            'Juegos de muebles convencionales (3-2-1), modulares y seccionales en L.',
            'Sillas de comedor, butacas de auditorio y artículos textiles para bebé.',
        ],
        dirtProblems: [
            'Polvo retenido asociado a alergias',
            'Manchas superficiales y profundas',
            'Hongos y bacterias por humedad',
            'Malos olores persistentes',
            'Olores de orina de mascota',
        ],
        steps: [
            {
                title: 'Limpieza profunda',
                detail: 'Aspirado completo y extracción del polvo acumulado en la tapicería.',
            },
            {
                title: 'Desmanchado',
                detail: 'Aplicación de formulación limpiadora que ayuda a reavivar color y brillo.',
            },
            {
                title: 'Desinfección',
                detail: 'Reducción de carga bacteriana y prevención de hongos en el tejido.',
            },
            {
                title: 'Desodorización',
                detail: 'Aditivo neutralizador de olores, especialmente eficaz frente a orina de mascota.',
            },
            {
                title: 'Secado rápido',
                detail: 'Según modalidad elegida (Básico 12–24 h, Express 80% en pocas horas, o Premium 100%).',
            },
        ],
        benefits: [
            'Conserva el buen estado, color y brillo original del tapizado.',
            'Extrae por completo el polvo retenido ayudando a prevenir alergias.',
            'Neutraliza olores persistentes, incluidos los de orina de mascota.',
            'El secado rápido evita la proliferación de hongos y bacterias.',
        ],
        specialCare: [
            'Atención cuidadosa sobre cada detalle del tejido y la estructura interna del mueble.',
            'El tratamiento a vapor aplica exclusivamente en la modalidad de secado inmediato (Premium).',
            'La evaluación de manchas complejas se confirma en sitio según el estado de la pieza.',
        ],
        clientNotes: [
            'El servicio a domicilio es totalmente gratuito en todos los distritos de Lima y Callao.',
            'Tres modalidades referenciales de secado: Básico (12–24 h), Express (80% en pocas horas) y Premium (100% uso inmediato).',
            'Cotizamos según la variedad y cantidad de muebles a lavar, con posibilidad de descuento por conjunto o volumen.',
        ],
        quotePlaceholder: 'Ej: Juego 3-2-1 + 4 sillas de comedor (variedad y cantidad)',
    },
    {
        id: 'alfombras',
        name: 'Lavado de Alfombras',
        shortName: 'Alfombras',
        tagline: 'Fijas, decorativas, alto tránsito y emergencias',
        icon: '/images/iconos/servicio-tapiceria-general.png',
        visualAsset: '/images/servicios/apoyo-alfombras.webp',
        visualAlt: 'Técnico operando equipo de extracción profunda sobre alfombra clara',
        quoteBoxTitle: 'Cotización por tamaño y cantidad de piezas',
        quoteBoxText:
            'El presupuesto se calcula únicamente por el tamaño y la cantidad de piezas a lavar. Nuestro servicio a domicilio es totalmente gratuito.',
        summary:
            'Limpieza integral y desinfección para todo tipo de alfombras decorativas, alfombras fijas y tapizones de alto tránsito en hogares, oficinas y empresas. Diseñada para devolver higiene y frescura preservando suavidad, textura y color, incluyendo respuesta ante inundaciones y emergencias.',
        materials: [
            'Alfombras egipcias, persas, chinas, indias y piezas de fibra de lana o alpaca.',
            'Alfombras fijas (tapizones de alto tránsito en oficinas y áreas comunes).',
            'Alfombras decorativas (sueltas) de sala o dormitorio.',
        ],
        dirtProblems: [
            'Suciedad adherida e impregnada con el tiempo',
            'Ácaros, hongos y bacterias causantes de alergias',
            'Desechos orgánicos del tránsito de personas o mascotas',
            'Olores persistentes, incluida orina de mascota',
            'Anegamientos por inundaciones y emergencias',
        ],
        steps: [
            {
                title: 'Lavado profundo',
                detail: 'Remoción de suciedad impregnada en la base de la fibra.',
            },
            {
                title: 'Desinfección anti-ácaros',
                detail: 'Control de ácaros, hongos y bacterias acumuladas por el uso.',
            },
            {
                title: 'Tratamiento a vapor',
                detail: 'Higienización térmica complementaria y neutralización de olores de mascota.',
            },
            {
                title: 'Secado controlado',
                detail: 'Finalización pensada para conservar suavidad, textura y tonalidad.',
            },
        ],
        benefits: [
            'Remueve la suciedad profundamente adherida con el paso del tiempo.',
            'Elimina desechos orgánicos derivados del tránsito de personas y mascotas.',
            'Preserva la calidad, suavidad, textura y color original de la pieza.',
            'Prolonga la vida útil de la alfombra mediante limpiezas periódicas.',
        ],
        specialCare: [
            'Proceso orientado a mantener la suavidad, textura y tonalidad original de las fibras.',
            'Para alfombras delicadas (lana, alpaca, persas o egipcias) nuestros técnicos evalúan la pieza antes de intervenir.',
        ],
        clientNotes: [
            'Cotización basada únicamente en el tamaño y la cantidad de piezas a lavar.',
            'Atención a domicilio totalmente gratuita en hogares, oficinas y empresas (incluye emergencias por inundaciones).',
        ],
        quotePlaceholder: 'Ej: 2 alfombras de sala (aprox. 3x2 m cada una)',
    },
    {
        id: 'cortinas',
        name: 'Lavado de Cortinas',
        shortName: 'Cortinas',
        tagline: 'Desinstalación, recojo, protector de ventana y reinstalación',
        icon: '/images/iconos/servicio-tapiceria-general.png',
        visualAsset: '/images/servicios/apoyo-cortinas.webp',
        visualAlt: 'Técnico realizando desinstalación e instalación de cortinas a domicilio',
        quoteBoxTitle: 'Servicio a domicilio totalmente gratuito',
        quoteBoxText:
            'Incluye desinstalación, recojo, protector temporal de ventana, entrega y reinstalación sin costo adicional de traslado. Cotiza según la cantidad de paños.',
        summary:
            'Mantenimiento y lavado integral de cortinas orientado a mantener ambientes limpios y saludables sin complicaciones. Incluye el ciclo completo a domicilio: desinstalación, recojo, limpieza profunda, entrega y reinstalación, colocando un protector temporal en la ventana durante el proceso.',
        materials: [
            'Cortinas residenciales y corporativas en general.',
            'Atención cuidadosa sobre confecciones estándar, plisadas o de gran formato.',
        ],
        dirtProblems: [
            'Polvo y suciedad ambiental acumulada',
            'Manchas superficiales',
            'Malos olores impregnados en el paño',
            'Carga microbiana ambiental',
        ],
        steps: [
            {
                title: 'Desinstalación y recojo',
                detail: 'Retiro cuidadoso en domicilio y colocación de protector temporal de ventana.',
            },
            {
                title: 'Limpieza profunda',
                detail: 'Lavado integral para desprender polvo y suciedad acumulada en los pliegues.',
            },
            {
                title: 'Desmanchado',
                detail: 'Tratamiento focalizado sobre marcas y manchas visibles.',
            },
            {
                title: 'Desodorización',
                detail: 'Neutralización de olores e higienización completa de la tela.',
            },
            {
                title: 'Entrega e instalación',
                detail: 'Devolución a domicilio y reinstalación final lista para usar.',
            },
        ],
        benefits: [
            'Logística puerta a puerta con recojo y entrega a domicilio totalmente gratuita.',
            'Desinstalación y posterior reinstalación incluidas en el servicio.',
            'Privacidad y resguardo mediante protector temporal de ventana durante el retiro.',
            'Cortinas limpias, desinfectadas e higienizadas.',
        ],
        specialCare: [
            'Colocación de protector para cubrir la ventana mientras dura el proceso de lavado.',
            'Manipulación cuidadosa de paños, rieles y accesorios durante el desmontaje y montaje.',
        ],
        clientNotes: [
            'No necesitas descolgar ni volver a instalar tus cortinas.',
            'Al solicitar cotización por WhatsApp indícanos la cantidad de paños o ventanas para coordinar tu visita gratuita a domicilio.',
        ],
        quotePlaceholder: 'Ej: 4 paños de cortina de sala y dormitorio',
    },
    {
        id: 'rollers',
        name: 'Lavado de Rollers',
        shortName: 'Rollers',
        tagline: 'Ciclo completo con protector temporal de ventana',
        icon: '/images/iconos/servicio-tapiceria-general.png',
        visualAsset: '/images/servicios/apoyo-rollers.webp',
        visualAlt: 'Cortinas roller limpias instaladas en ventana de ambiente iluminado',
        quoteBoxTitle: 'Servicio a domicilio totalmente gratuito',
        quoteBoxText:
            'Incluye desinstalación, recojo, protector temporal de ventana, entrega y reinstalación sin costo de traslado. Cotiza indicando cantidad de rollers.',
        summary:
            'Mantenimiento y lavado especializado para cortinas roller orientado a conseguir una limpieza profunda y devolverles una apariencia higiénica e impecable. Abarca desde la desinstalación y recojo hasta el desmanchado, desodorización, entrega e instalación final en tu domicilio.',
        materials: [
            'Cortinas roller de hogares, oficinas y espacios comerciales.',
            'Atención cuidadosa de mecanismos manuales o motorizados al desinstalar e instalar.',
        ],
        dirtProblems: [
            'Suciedad adherida por exposición a ventanas',
            'Manchas puntuales',
            'Malos olores ambientales',
            'Carga microbiana superficial',
        ],
        steps: [
            {
                title: 'Desinstalación y recojo',
                detail: 'Desmontaje en domicilio e instalación de protector temporal para cubrir la ventana.',
            },
            {
                title: 'Limpieza profunda',
                detail: 'Higienización integral de los lienzos de roller.',
            },
            {
                title: 'Desmanchado',
                detail: 'Atención de manchas acumuladas en el paño.',
            },
            {
                title: 'Desodorización',
                detail: 'Eliminación de olores y acabado desinfectado.',
            },
            {
                title: 'Entrega e instalación',
                detail: 'Traslado al domicilio y colocación nuevamente en sus soportes.',
            },
        ],
        benefits: [
            'Servicio completo con recojo y entrega a domicilio totalmente gratuita.',
            'Incluye desinstalación e instalación de los rollers.',
            'Protector temporal para mantener cubierta tu ventana durante el proceso.',
            'Rollers limpios, desinfectados e higienizados.',
        ],
        specialCare: [
            'Resguardo de la ventana con protector temporal mientras los rollers están en mantenimiento.',
            'Indica al agendar si tus rollers cuentan con sistema motorizado.',
        ],
        clientNotes: [
            'Servicio pensado para hogares y oficinas sin costo adicional por traslado.',
            'Consulta vía WhatsApp indicando la cantidad de rollers y medidas aproximadas para confirmar plazos y presupuesto.',
        ],
        quotePlaceholder: 'Ej: 3 cortinas roller de oficina o dormitorio',
    },
    {
        id: 'estores',
        name: 'Lavado de Estores',
        shortName: 'Estores',
        tagline: 'Lavado cuidadoso que protege la estructura del tejido',
        icon: '/images/iconos/servicio-tapiceria-general.png',
        visualAsset: '/images/servicios/apoyo-estores.webp',
        visualAlt: 'Estores limpios instalados en sala luminosa con acabados cuidados',
        quoteBoxTitle: 'Servicio a domicilio totalmente gratuito',
        quoteBoxText:
            'Incluye desinstalación, recojo, entrega y reinstalación sin costo de traslado. Tratamiento cuidadoso para piezas delicadas según cantidad.',
        summary:
            'Mantenimiento y lavado cuidadoso para cortinas tipo estor y persianas, enfocado en limpiar e higienizar en profundidad respetando la estructura del tejido de estas piezas delicadas. Contempla desinstalación, recojo, tratamiento especializado, entrega y reinstalación a domicilio.',
        materials: [
            'Cortinas estores y persianas (piezas delicadas de hogar u oficina).',
            'Limpieza calibrada para conservar caída, pliegues y estructura original.',
        ],
        dirtProblems: [
            'Suciedad profunda acumulada en pliegues y lamas',
            'Manchas por uso y exposición',
            'Malos olores',
            'Microorganismos en el tejido',
        ],
        steps: [
            {
                title: 'Desinstalación y recojo',
                detail: 'Retiro en domicilio con cuidado sobre la pieza y sus accesorios.',
            },
            {
                title: 'Limpieza profunda delicada',
                detail: 'Lavado cuidadosamente calibrado para respetar la estructura del tejido.',
            },
            {
                title: 'Desmanchado',
                detail: 'Tratamiento de manchas sin maltratar la caída del estor.',
            },
            {
                title: 'Desodorización',
                detail: 'Higienización final y neutralización de olores.',
            },
            {
                title: 'Entrega e instalación',
                detail: 'Devolución y reinstalación a domicilio.',
            },
        ],
        benefits: [
            'Cuidado expreso de la estructura del tejido en piezas delicadas.',
            'Recojo y entrega directamente en tu domicilio de forma totalmente gratuita.',
            'Desinstalación e instalación incluidas en el proceso.',
            'Estores y persianas limpios, desinfectados e higienizados.',
        ],
        specialCare: [
            'Lavado cuidadoso diseñado para respetar la estructura del tejido de tus estores y persianas.',
            'Si requieres resguardo temporal en ventana durante el retiro, consúltalo al momento de agendar.',
        ],
        clientNotes: [
            'Incluye desinstalación, recojo, entrega e instalación a domicilio totalmente gratuita.',
            'Te confirmamos el plazo de entrega y el presupuesto exacto vía WhatsApp según la cantidad de piezas.',
        ],
        quotePlaceholder: 'Ej: 2 estores de dormitorio (aprox. 1.50 m de ancho)',
    },
]
