// Datos de la wiki sobre pruebas de software
const wikiData = {
    "pruebas unitarias": {
        title: "Pruebas Unitarias",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas unitarias son un tipo de prueba de software donde se verifican componentes individuales o unidades de código para asegurar que funcionan correctamente de manera aislada.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se realizan pruebas sobre las unidades más pequeñas de software, como funciones, métodos o clases, aislándolas del resto del sistema. Se utilizan frameworks como JUnit, NUnit o Jest para automatizar estas pruebas.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Permiten detectar errores temprano en el desarrollo, facilitan el mantenimiento del código, sirven como documentación viva y permiten realizar refactorizaciones con mayor confianza.</p>
            </div>
        `
    },
    "pruebas de integración": {
        title: "Pruebas de Integración",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas de integración verifican que diferentes módulos o componentes de software funcionen correctamente cuando se combinan entre sí.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se prueban las interfaces y la interacción entre componentes integrados. Pueden seguir diferentes estrategias como integración big-bang, incremental, top-down o bottom-up.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Detectan defectos en las interfaces entre módulos, verifican que los componentes colaboran correctamente y aseguran que el sistema se comporta como se espera cuando sus partes trabajan juntas.</p>
            </div>
        `
    },
    "pruebas de sistemas": {
        title: "Pruebas de Sistemas",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas de sistemas evalúan el comportamiento completo e integrado del sistema de software para verificar que cumple con los requisitos especificados.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se prueba el sistema completo en un entorno que simula el de producción, verificando funcionalidades end-to-end, rendimiento, seguridad y otros atributos de calidad.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Permiten validar que el sistema cumple con todos los requisitos funcionales y no funcionales antes de su implementación, reduciendo riesgos en producción.</p>
            </div>
        `
    },
    "prueba de aceptación": {
        title: "Prueba de Aceptación",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de aceptación es la fase final de testing donde se valida que el sistema cumple con los requisitos del cliente y está listo para su implementación.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Generalmente las realizan los usuarios finales o el cliente en un entorno que simula el ambiente de producción. Pueden ser pruebas de aceptación del usuario (UAT) o pruebas de aceptación operacional (OAT).</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Determinan si el software es aceptable para su entrega e implementación, verificando que satisface las necesidades del negocio y los requisitos acordados.</p>
            </div>
        `
    },
    "prueba de caja negra": {
        title: "Prueba de Caja Negra",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de caja negra es una técnica de testing donde se evalúa la funcionalidad del software sin conocer su estructura interna o implementación.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>El tester se basa en los requisitos y especificaciones para diseñar casos de prueba, sin considerar cómo está implementado el código. Se enfoca en entradas y salidas.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Permite verificar que el software cumple con los requisitos desde la perspectiva del usuario, identifica discrepancias en las especificaciones y es independiente de la implementación.</p>
            </div>
        `
    },
    "prueba de caja blanca": {
        title: "Prueba de Caja Blanca",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de caja blanca es una técnica donde se verifica la estructura interna, el diseño y la implementación del código del software.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>El tester tiene acceso al código fuente y diseña casos de prueba basados en la lógica interna, cubriendo caminos, condiciones y bucles del código.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Permite encontrar errores en la implementación, mejorar la cobertura del código, optimizar el rendimiento y asegurar la calidad interna del software.</p>
            </div>
        `
    },
    "pruebas funcionales": {
        title: "Pruebas Funcionales",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas funcionales verifican que el software cumple con los requisitos funcionales especificados, probando las funciones y características del sistema.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se validan las funciones del software mediante la ejecución de casos de prueba que simulan el uso real, verificando que las salidas sean las esperadas para determinadas entradas.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Aseguran que el software realiza las funciones para las que fue diseñado, detectan defectos en la funcionalidad y validan que el sistema se comporta según lo especificado.</p>
            </div>
        `
    },
    "pruebas no funcionales": {
        title: "Pruebas No Funcionales",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas no funcionales evalúan atributos de calidad del software como rendimiento, usabilidad, seguridad y confiabilidad, más que sus funciones específicas.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se prueban características como el tiempo de respuesta bajo carga, la facilidad de uso, la resistencia a ataques de seguridad y la capacidad de recuperación ante fallos.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Determinan la calidad general del software, identifican problemas que afectan la experiencia del usuario y aseguran que el sistema cumple con los estándares de calidad requeridos.</p>
            </div>
        `
    },
    "pruebas relacionadas con el cambio": {
        title: "Pruebas Relacionadas con el Cambio",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Son pruebas que se realizan cuando se modifica el software para verificar que los cambios no han introducido nuevos defectos o afectado funcionalidades existentes.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Incluyen pruebas de regresión para verificar que lo que funcionaba antes sigue funcionando, y pruebas de confirmación para validar que los cambios específicos se han implementado correctamente.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Mantienen la estabilidad del software durante su evolución, previenen la introducción de nuevos errores y aseguran la calidad continua a lo largo del ciclo de vida del producto.</p>
            </div>
        `
    },
    "prueba de regresión": {
        title: "Prueba de Regresión",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de regresión verifica que los cambios recientes en el software no han afectado negativamente a las funcionalidades existentes que ya estaban funcionando.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se ejecutan pruebas previamente exitosas después de realizar modificaciones en el código para asegurar que siguen pasando. Pueden ser automatizadas para mayor eficiencia.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Previenen la reintroducción de errores corregidos anteriormente, mantienen la estabilidad del software durante el desarrollo continuo y reducen el riesgo de degradación de funcionalidades.</p>
            </div>
        `
    },
    "prueba de confirmación": {
        title: "Prueba de Confirmación",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de confirmación valida que un defecto reportado ha sido corregido correctamente y que la solución no ha introducido nuevos problemas.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se reproduce el escenario que originalmente causó el defecto para verificar que ya no ocurre, y se realizan pruebas adicionales alrededor de la corrección para asegurar su robustez.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Verifican que las correcciones de errores son efectivas, aseguran la calidad de las soluciones implementadas y proporcionan confianza para cerrar los reportes de defectos.</p>
            </div>
        `
    },
    "prueba de rendimiento": {
        title: "Prueba de Rendimiento",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de rendimiento evalúa cómo se comporta el software bajo diversas condiciones de carga y estrés, midiendo métricas como tiempo de respuesta y utilización de recursos.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se simulan diferentes escenarios de uso con herramientas especializadas que generan carga en el sistema, midiendo su comportamiento y identificando cuellos de botella.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Identifican problemas de rendimiento antes del despliegue en producción, aseguran que el sistema puede manejar la carga esperada y optimizan la experiencia del usuario.</p>
            </div>
        `
    },
    "prueba de usabilidad": {
        title: "Prueba de Usabilidad",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de usabilidad evalúa qué tan fácil e intuitivo es usar el software desde la perspectiva del usuario final.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Usuarios reales interactúan con el software mientras se observa su comportamiento, se miden tiempos de completado de tareas y se recopila retroalimentación sobre la experiencia.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Mejoran la satisfacción del usuario, reducen la curva de aprendizaje, aumentan la productividad y identifican problemas de diseño que afectan la experiencia de uso.</p>
            </div>
        `
    },
    "prueba de seguridad": {
        title: "Prueba de Seguridad",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de seguridad identifica vulnerabilidades y asegura que el software protege adecuadamente los datos y recursos contra accesos no autorizados o ataques maliciosos.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se realizan análisis estáticos de código, pruebas de penetración, escaneo de vulnerabilidades y pruebas de autenticación y autorización para identificar puntos débiles.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Protegen la información sensible, previenen brechas de seguridad, cumplen con regulaciones y estándares de seguridad, y mantienen la confianza de los usuarios.</p>
            </div>
        `
    },
    "prueba de recuperación": {
        title: "Prueba de Recuperación",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de recuperación verifica la capacidad del software para recuperarse después de fallos o interrupciones y volver a un estado operativo normal.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se simulan diferentes tipos de fallos (hardware, software, red) y se observa cómo el sistema responde, se recupera y restaura sus funcionalidades.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Aseguran la continuidad del negocio, minimizan el tiempo de inactividad, validan los procedimientos de contingencia y aumentan la confiabilidad del sistema.</p>
            </div>
        `
    },
    "prueba de carga": {
        title: "Prueba de Carga",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de carga evalúa el comportamiento del software bajo la carga de trabajo esperada en condiciones normales de operación.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se somete al sistema a un volumen de transacciones o usuarios similar al que experimentaría en producción, midiendo su rendimiento y estabilidad.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Verifican que el sistema puede manejar la carga esperada, identifican límites de capacidad y aseguran un rendimiento aceptable durante el uso normal.</p>
            </div>
        `
    },
    "prueba de estrés": {
        title: "Prueba de Estrés",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de estrés lleva al software más allá de sus límites operativos normales para evaluar su comportamiento bajo condiciones extremas.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se aplica una carga progresivamente mayor hasta que el sistema falla, observando cómo maneja los recursos, gestiona los errores y se recupera.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Identifican el punto de ruptura del sistema, validan los mecanismos de manejo de errores y ayudan a planificar la escalabilidad futura.</p>
            </div>
        `
    },
    "pruebas de escalabilidad": {
        title: "Pruebas de Escalabilidad",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>Las pruebas de escalabilidad evalúan la capacidad del software para manejar un crecimiento en la carga de trabajo manteniendo o mejorando su rendimiento.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se mide el rendimiento del sistema mientras se aumenta gradualmente la carga o se añaden recursos, analizando cómo escala horizontal o verticalmente.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Permiten planificar el crecimiento futuro, identifican límites de escalabilidad y aseguran que el sistema puede expandirse para satisfacer demandas crecientes.</p>
            </div>
        `
    },
    "prueba concurrencia": {
        title: "Prueba de Concurrencia",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de concurrencia verifica el comportamiento del software cuando múltiples usuarios o procesos acceden simultáneamente a los mismos recursos.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se simulan múltiples usuarios realizando operaciones concurrentes para detectar condiciones de carrera, bloqueos deadlocks y problemas de sincronización.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Identifican problemas de sincronización que pueden causar inconsistencia de datos, bloqueos del sistema o comportamientos inesperados en entornos multiusuario.</p>
            </div>
        `
    },
    "prueba de experiencia de usuario": {
        title: "Prueba de Experiencia de Usuario",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de experiencia de usuario (UX) evalúa todos los aspectos de la interacción del usuario con el software, incluyendo usabilidad, accesibilidad y satisfacción emocional.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se realizan pruebas con usuarios reales, entrevistas, encuestas de satisfacción y análisis de métricas de interacción para medir la calidad general de la experiencia.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Mejoran la adopción del software, aumentan la lealtad del usuario, reducen el soporte necesario y crean productos más atractivos y efectivos.</p>
            </div>
        `
    },
    "prueba de accesibilidad": {
        title: "Prueba de Accesibilidad",
        content: `
            <div class="entry-section">
                <h3>¿Qué es?</h3>
                <p>La prueba de accesibilidad verifica que el software puede ser utilizado por personas con discapacidades visuales, auditivas, motoras o cognitivas.</p>
            </div>
            <div class="entry-section">
                <h3>¿Cómo funciona?</h3>
                <p>Se evalúa el cumplimiento de estándares como WCAG, se utilizan herramientas automatizadas de escaneo y se realizan pruebas con usuarios con diferentes capacidades.</p>
            </div>
            <div class="entry-section">
                <h3>Importancia</h3>
                <p>Aseguran la inclusión digital, cumplen con requisitos legales, amplían el mercado potencial y mejoran la experiencia para todos los usuarios.</p>
            </div>
        `
    }
};