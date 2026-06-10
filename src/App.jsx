import { useState } from 'react';
import FlowDiagram from './components/FlowDiagram';
import FlowDiagram2 from './components/FlowDiagram2';
import SidebarMenu from './components/SidebarMenu';
import { BookOpen } from 'lucide-react';

const descriptions = {
  '1.1': (
    <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
      <p>
        Se desea crear una base de datos para registrar información correspondiente a los Juegos Centroamericanos y del Caribe (JCC) que permita satisfacer consultas frecuentes sobre las competencias de las diferentes disciplinas deportivas involucradas.
      </p>
      <p>
        De una <strong>edición</strong> se conoce el número de orden consecutivo, nombre oficial, fechas de inauguración y clausura, logo, mascota, ciudades sede y subsedes.
      </p>
      <p>
        De cada <strong>ciudad</strong> se conoce su código, nombre, país, altura, temperatura promedio e instalaciones deportivas. De cada <strong>instalación deportiva</strong> se registra su identificador, nombre y capacidad.
      </p>
      <p>
        Para cada edición se deciden los <strong>deportes</strong>. De cada deporte se conoce el identificador, nombre, pictograma y las disciplinas. De cada <strong>disciplina</strong> se conoce el código y nombre.
      </p>
      <p>
        Se inscribe un conjunto de <strong>países</strong>. De cada país se almacena código, nombre oficial, nombre corto, ISO3, bandera e himno. De los <strong>deportistas</strong> se conoce identificador, nombre, fecha y país de nacimiento, país que representan y disciplina en que compiten.
      </p>
      <p>
        Una <strong>competencia</strong> se desarrolla en una instalación y fecha determinada para evaluar a deportistas en una disciplina. Se registra éxito/fracaso, marca, unidad de medida y si avanza (y causa de no avanzar).
      </p>
      <p>
        Si es una <strong>competencia final</strong>, se almacena además el lugar alcanzado y el color de medalla.
      </p>
    </div>
  ),
  '1.2': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
        <h3 className="font-bold text-yellow-900 mb-1">Definicion (Conferencias 5 y 6)</h3>
        <p className="text-yellow-800 text-xs">
          Un <strong>esquema relacional</strong> se expresa como <strong>R(U, F)</strong>:
          <strong> R</strong> = nombre de la relacion, <strong>U</strong> = conjunto de atributos,
          <strong> F</strong> = <strong>dependencias funcionales (DFs)</strong> que se cumplen en R.
          Una descomposicion {'\u03C1'} = {'{'}R1(U1,F1), ..., Rn(Un,Fn){'}'} con {'\u222A'}Ui = U y Fi = {'\u03A0'}_Ui(F).
        </p>
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 1 — DFs derivadas del MERX
      </h3>
      <p className="text-xs text-slate-500">Cada entidad e interrelacion genera DFs. Se agrupan por determinante.</p>
      <div className="font-mono text-xs bg-white border rounded p-3 space-y-1">
        <span className="text-blue-700 font-bold">Grupo 1</span> — Edicion<br />
        idEdicion → nombreOficial, fechaInauguracion, fechaClausura, logo, mascota<br />
        <span className="text-blue-700 font-bold">Grupo 2</span> — Ciudad<br />
        idCiudad → nombre, pais, altura, temperatura<br />
        <span className="text-blue-700 font-bold">Grupo 3</span> — Instalacion + Ubicada_En (1:N)<br />
        idInstalacion → nombre, capacidad, idCiudad<br />
        <span className="text-blue-700 font-bold">Grupo 4</span> — Pais<br />
        codPais → nombreOficial, nombreCorto, ISO3, bandera, himno<br />
        <span className="text-blue-700 font-bold">Grupo 5</span> — Deporte<br />
        idDeporte → nombre, pictograma<br />
        <span className="text-blue-700 font-bold">Grupo 6</span> — Disciplina (entidad debil + Pertenece_A)<br />
        (idDeporte, codDisciplina) → nombre<br />
        <span className="text-blue-700 font-bold">Grupo 7</span> — Deportista + Origen + Representacion (2x 1:N)<br />
        idDeportista → nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta<br />
        <span className="text-blue-700 font-bold">Grupo 8</span> — Competencia + Aloja + Clasifica (N:1)<br />
        idCompetencia → fecha, idInstalacion, idDeporte, codDisciplina<br />
        <span className="text-blue-700 font-bold">Grupo 9</span> — Alberga (M:N con atributo)<br />
        (idEdicion, idCiudad) → tipoSede<br />
        <span className="text-blue-700 font-bold">Grupo 10</span> — Inscripcion (agregacion M:N con atributo)<br />
        (idEdicion, codPais) → fechaInscripcion<br />
        <span className="text-blue-700 font-bold">Grupo 11</span> — Participa_Deporte (agregacion M:N)<br />
        (idEdicion, codPais, idDeporte) → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 12</span> — Programa (M:N)<br />
        (idEdicion, idDeporte, codDisciplina) → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 13</span> — Inscrito_En (M:N)<br />
        (idDeportista, idDeporte, codDisciplina) → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 14</span> — Participacion (M:N con atributos)<br />
        (idDeportista, idCompetencia) → exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 2 — Cubrimiento Minimal
      </h3>
      <div className="font-mono text-xs bg-white border border-green-300 rounded p-3 space-y-1 text-green-900">
        <span className="font-bold text-green-700"> No hay atributos redundantes</span> — ningun determinante
        contiene un subconjunto propio que preserve F+.<br />
        <span className="font-bold text-green-700"> No hay DFs redundantes</span> — ninguna DF se deduce
        del resto del conjunto.<br />
        <span className="font-bold text-green-700"> Grupos 11-13</span> — no generan DFs no triviales
        (solo PK → PK). Se preservan como esquemas independientes.
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 3 — Algoritmo de Descomposicion en 3FN
      </h3>
      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Algoritmo</strong> (Conferencia 6):
        <em> “Por cada DF X → A en F (cubrimiento minimal),
        crear un esquema R(U, F) con U = X {'{'}A{'}'} y F = {'{'}X → A{'}'}.
        Varias DFs con igual X se combinan en R(U, F) con U = X {'{'}A1, ..., Ak{'}'}.”</em>
      </div>

      <div className="font-mono text-xs space-y-2">
        {[
          {id: 'R1', name: 'Edicion', attrs: 'idEdicion, nombreOficial, fechaInauguracion, fechaClausura, logo, mascota',
           dfs: 'idEdicion → nombreOficial, fechaInauguracion, fechaClausura, logo, mascota'},
          {id: 'R2', name: 'Ciudad', attrs: 'idCiudad, nombre, pais, altura, temperatura',
           dfs: 'idCiudad → nombre, pais, altura, temperatura'},
          {id: 'R3', name: 'Instalacion', attrs: 'idInstalacion, nombre, capacidad, idCiudad',
           dfs: 'idInstalacion → nombre, capacidad, idCiudad'},
          {id: 'R4', name: 'Pais', attrs: 'codPais, nombreOficial, nombreCorto, ISO3, bandera, himno',
           dfs: 'codPais → nombreOficial, nombreCorto, ISO3, bandera, himno'},
          {id: 'R5', name: 'Deporte', attrs: 'idDeporte, nombre, pictograma',
           dfs: 'idDeporte → nombre, pictograma'},
          {id: 'R6', name: 'Disciplina', attrs: 'idDeporte, codDisciplina, nombre',
           dfs: '(idDeporte, codDisciplina) → nombre'},
          {id: 'R7', name: 'Deportista', attrs: 'idDeportista, nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta',
           dfs: 'idDeportista → nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta'},
          {id: 'R8', name: 'Competencia', attrs: 'idCompetencia, fecha, idInstalacion, idDeporte, codDisciplina',
           dfs: 'idCompetencia → fecha, idInstalacion, idDeporte, codDisciplina'},
          {id: 'R9', name: 'Alberga', attrs: 'idEdicion, idCiudad, tipoSede',
           dfs: '(idEdicion, idCiudad) → tipoSede'},
          {id: 'R10', name: 'Inscripcion', attrs: 'idEdicion, codPais, fechaInscripcion',
           dfs: '(idEdicion, codPais) → fechaInscripcion'},
          {id: 'R11', name: 'Participa_Deporte', attrs: 'idEdicion, codPais, idDeporte',
           dfs: 'sin DFs no triviales'},
          {id: 'R12', name: 'Programa', attrs: 'idEdicion, idDeporte, codDisciplina',
           dfs: 'sin DFs no triviales'},
          {id: 'R13', name: 'Inscrito_En', attrs: 'idDeportista, idDeporte, codDisciplina',
           dfs: 'sin DFs no triviales'},
          {id: 'R14', name: 'Participacion', attrs: 'idDeportista, idCompetencia, exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla',
           dfs: '(idDeportista, idCompetencia) → exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla'},
          {id: 'R15', name: 'Comp_Final', attrs: 'idCompetencia',
           dfs: 'sin DFs no triviales'},
        ].map(({id, name, attrs, dfs}) => (
          <div key={id} className="bg-gray-900 text-green-300 p-3 rounded">
            <span className="text-yellow-300 font-bold">{id}</span>(<span className="text-blue-300">{name}</span>):
            U = {'{'}
            <span className="">{attrs}</span>
            {'}'}<br />
            <span className="text-gray-400">F = {'{'}</span>
            <span dangerouslySetInnerHTML={{__html: dfs}} />
            <span className="text-gray-400">{'}'}</span>
            {name === 'Participacion' && (
              <><br /><span className="text-cyan-400">//</span> lugar, medalla son NULL en no-finales</>
            )}
          </div>
        ))}
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">Resumen — Descomposicion {'\u03C1'}</h3>
      <div className="bg-gray-900 text-green-300 p-4 rounded-lg font-mono text-xs leading-relaxed">
        {'\u03C1'} = Edicion(U1,F1), Ciudad(U2,F2), Instalacion(U3,F3), Pais(U4,F4), Deporte(U5,F5),<br />
           Disciplina(U6,F6), Deportista(U7,F7), Competencia(U8,F8), Alberga(U9,F9),<br />
           Inscripcion(U10,F10), Participa_Deporte(U11,F11), Programa(U12,F12),<br />
           Inscrito_En(U13,F13), Participacion(U14,F14), Comp_Final(U15,F15)
      </div>
    </div>
  ),
  '2.1': (
    <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
      <p>
        La compañía <strong>CubaRent</strong> se especializa en la renta de autos. Se necesita una base de datos que responda a los requerimientos informacionales de dicha compañía.
      </p>
      <p>
        De los <strong>modelos de autos</strong> se conoce su identificador, nombre, fabricante y año de salida al mercado. De los <strong>autos</strong> se conoce el número de serie asignado por el fabricante y la cantidad de millas que han recorrido.
      </p>
      <p>
        De los <strong>clientes</strong> se conoce su carnet de identidad, nombre completo, dirección y salario mensual. Durante un período de tiempo (fecha de inicio y fecha de terminación), un cliente puede alquilar múltiples autos, pero un auto solo puede estar alquilado por un cliente a la vez.
      </p>
      <p>
        La compañía realiza evaluaciones y contrata seguros. La <strong>evaluación</strong> de un automóvil es realizada por un <strong>técnico</strong> (identificador, nombre y especialidad). De una evaluación se registra la fecha, resultados preliminares (abolladuras visibles, rayones visibles y estado de los cristales) y puede incluir <strong>pruebas</strong> especializadas (identificador, nombre) con su informe de resultado.
      </p>
      <p>
        Un <strong>contrato de seguro</strong> hace responsable a una <strong>aseguradora</strong> (nombre, representante, perjuicios cubiertos: ROBO, ACCIDENTE, AVERÍAS) de un automóvil durante un período. Un auto puede estar asegurado por varias aseguradoras simultáneamente. En cada contrato se determina el dinero a pagar por cada tipo de perjuicio cubierto.
      </p>
      <p>
        La compañía implementa un sistema de <strong>mantenimiento</strong> priorizando autos con más de 10 000 millas. Se definen <strong>planes</strong> (PLAN A, B, C) compuestos por <strong>acciones</strong> de mantenimiento (nombre, tiempo).
      </p>
    </div>
  ),
  '2.2': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
        <h3 className="font-bold text-yellow-900 mb-1">Definicion (Conferencias 5 y 6)</h3>
        <p className="text-yellow-800 text-xs">
          Un <strong>esquema relacional</strong> se expresa como <strong>R(U, F)</strong>:
          <strong> R</strong> = nombre de la relacion, <strong>U</strong> = conjunto de atributos,
          <strong> F</strong> = <strong>dependencias funcionales (DFs)</strong> que se cumplen en R.
          Una descomposicion {'\u03C1'} = {'{'}R1(U1,F1), ..., Rn(Un,Fn){'}'} con {'\u222A'}Ui = U y Fi = {'\u03A0'}_Ui(F).
        </p>
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 1 — DFs derivadas del MERX
      </h3>
      <p className="text-xs text-slate-500">Cada entidad e interrelacion genera DFs. Se agrupan por determinante.</p>
      <div className="font-mono text-xs bg-white border rounded p-3 space-y-1">
        <span className="text-blue-700 font-bold">Grupo 1</span> — Cliente<br />
        CI → nombreCompleto, direccion, salarioMensual<br />
        <span className="text-blue-700 font-bold">Grupo 2</span> — Auto + Posee (N:1)<br />
        numSerie → millas, idModelo<br />
        <span className="text-blue-700 font-bold">Grupo 3</span> — Modelo_Auto<br />
        idModelo → nombreModelo, fabricante, añoSalida<br />
        <span className="text-blue-700 font-bold">Grupo 4</span> — Técnico<br />
        idTecnico → nombreTecnico, especialidad<br />
        <span className="text-blue-700 font-bold">Grupo 5</span> — Prueba<br />
        idPrueba → nombrePrueba<br />
        <span className="text-blue-700 font-bold">Grupo 6</span> — Aseguradora<br />
        nombreAseguradora → representante<br />
        <span className="text-blue-700 font-bold">Grupo 7</span> — Perjuicio<br />
        tipoPerjuicio → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 8</span> — Plan_Mantenimiento<br />
        letra → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 9</span> — Acción_Mantenimiento<br />
        nombreAccion → tiempo<br />
        <span className="text-blue-700 font-bold">Grupo 10</span> — Alquiler (M:N con atributos)<br />
        (CI, numSerie, fechaInicio) → fechaTerminacion<br />
        <span className="text-blue-700 font-bold">Grupo 11</span> — Evaluación (agregación M:N con atributos)<br />
        (numSerie, idTecnico, fecha) → abolladurasVisibles, rayonesVisibles, estadoCristales<br />
        <span className="text-blue-700 font-bold">Grupo 12</span> — Incluye_Prueba (M:N)<br />
        (numSerie, idTecnico, fecha, idPrueba) → informe<br />
        <span className="text-blue-700 font-bold">Grupo 13</span> — Contrato_Seguro (agregación M:N con atributos)<br />
        (nombreAseguradora, numSerie, fechaInicio) → fechaTerminacion<br />
        <span className="text-blue-700 font-bold">Grupo 14</span> — Tarifa (M:N)<br />
        (nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio) → montoAPagar<br />
        <span className="text-blue-700 font-bold">Grupo 15</span> — Asigna_Plan (M:N)<br />
        (numSerie, letra) → (sin DFs no triviales)<br />
        <span className="text-blue-700 font-bold">Grupo 16</span> — Compone (M:N)<br />
        (letra, nombreAccion) → (sin DFs no triviales)
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 2 — Cubrimiento Minimal
      </h3>
      <div className="font-mono text-xs bg-white border border-green-300 rounded p-3 space-y-1 text-green-900">
        <span className="font-bold text-green-700"> No hay atributos redundantes</span> — ningun determinante
        contiene un subconjunto propio que preserve F+.<br />
        <span className="font-bold text-green-700"> No hay DFs redundantes</span> — ninguna DF se deduce
        del resto del conjunto.<br />
        <span className="font-bold text-green-700"> Grupos 7, 8, 15, 16</span> — no generan DFs no triviales
        (solo PK → PK). Se preservan como esquemas independientes.
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">
        Paso 3 — Algoritmo de Descomposicion en 3FN
      </h3>
      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Algoritmo</strong> (Conferencia 6):
        <em> “Por cada DF X → A en F (cubrimiento minimal),
        crear un esquema R(U, F) con U = X {'{'}A{'}'} y F = {'{'}X → A{'}'}.
        Varias DFs con igual X se combinan en R(U, F) con U = X {'{'}A1, ..., Ak{'}'}.”</em>
      </div>

      <div className="font-mono text-xs space-y-2">
        {[
          {id: 'R1', name: 'Cliente', attrs: 'CI, nombreCompleto, direccion, salarioMensual',
           dfs: 'CI → nombreCompleto, direccion, salarioMensual'},
          {id: 'R2', name: 'Auto', attrs: 'numSerie, millas, idModelo',
           dfs: 'numSerie → millas, idModelo'},
          {id: 'R3', name: 'Modelo_Auto', attrs: 'idModelo, nombreModelo, fabricante, añoSalida',
           dfs: 'idModelo → nombreModelo, fabricante, añoSalida'},
          {id: 'R4', name: 'Técnico', attrs: 'idTecnico, nombreTecnico, especialidad',
           dfs: 'idTecnico → nombreTecnico, especialidad'},
          {id: 'R5', name: 'Prueba', attrs: 'idPrueba, nombrePrueba',
           dfs: 'idPrueba → nombrePrueba'},
          {id: 'R6', name: 'Aseguradora', attrs: 'nombreAseguradora, representante',
           dfs: 'nombreAseguradora → representante'},
          {id: 'R7', name: 'Perjuicio', attrs: 'tipoPerjuicio',
           dfs: 'sin DFs no triviales'},
          {id: 'R8', name: 'Plan_Mantenimiento', attrs: 'letra',
           dfs: 'sin DFs no triviales'},
          {id: 'R9', name: 'Acción_Mantenimiento', attrs: 'nombreAccion, tiempo',
           dfs: 'nombreAccion → tiempo'},
          {id: 'R10', name: 'Alquiler', attrs: 'CI, numSerie, fechaInicio, fechaTerminacion',
           dfs: '(CI, numSerie, fechaInicio) → fechaTerminacion'},
          {id: 'R11', name: 'Evaluación', attrs: 'numSerie, idTecnico, fecha, abolladurasVisibles, rayonesVisibles, estadoCristales',
           dfs: '(numSerie, idTecnico, fecha) → abolladurasVisibles, rayonesVisibles, estadoCristales'},
          {id: 'R12', name: 'Incluye_Prueba', attrs: 'numSerie, idTecnico, fecha, idPrueba, informe',
           dfs: '(numSerie, idTecnico, fecha, idPrueba) → informe'},
          {id: 'R13', name: 'Contrato_Seguro', attrs: 'nombreAseguradora, numSerie, fechaInicio, fechaTerminacion',
           dfs: '(nombreAseguradora, numSerie, fechaInicio) → fechaTerminacion'},
          {id: 'R14', name: 'Tarifa', attrs: 'nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio, montoAPagar',
           dfs: '(nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio) → montoAPagar'},
          {id: 'R15', name: 'Asigna_Plan', attrs: 'numSerie, letra',
           dfs: 'sin DFs no triviales'},
          {id: 'R16', name: 'Compone', attrs: 'letra, nombreAccion',
           dfs: 'sin DFs no triviales'},
        ].map(({id, name, attrs, dfs}) => (
          <div key={id} className="bg-gray-900 text-green-300 p-3 rounded">
            <span className="text-yellow-300 font-bold">{id}</span>(<span className="text-blue-300">{name}</span>):
            U = {'{'}
            <span className="">{attrs}</span>
            {'}'}<br />
            <span className="text-gray-400">F = {'{'}</span>
            <span dangerouslySetInnerHTML={{__html: dfs}} />
            <span className="text-gray-400">{'}'}</span>
          </div>
        ))}
      </div>

      <h3 className="font-bold text-slate-800 text-base border-b pb-1">Resumen — Descomposicion {'\u03C1'}</h3>
      <div className="bg-gray-900 text-green-300 p-4 rounded-lg font-mono text-xs leading-relaxed">
        {'\u03C1'} = Cliente(R1,F1), Auto(R2,F2), Modelo_Auto(R3,F3), Técnico(R4,F4), Prueba(R5,F5),<br />
           Aseguradora(R6,F6), Perjuicio(R7,F7), Plan_Mantenimiento(R8,F8),<br />
           Acción_Mantenimiento(R9,F9), Alquiler(R10,F10),<br />
           Evaluación(R11,F11), Incluye_Prueba(R12,F12),<br />
           Contrato_Seguro(R13,F13), Tarifa(R14,F14), Asigna_Plan(R15,F15),<br />
           Compone(R16,F16)
      </div>
    </div>
  ),
  '2.3': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">

      { /* ============================================================
           SECCION 0: CONDICIONES DE CORRECTITUD TEORICA
           ============================================================ */ }
      <div className="bg-green-50 p-4 rounded-lg border-2 border-green-500">
        <h3 className="font-bold text-green-900 text-base mb-2">
          Condiciones de Correctitud Teorica (Conferencia 7)
        </h3>
        <p className="text-green-800 text-xs mb-2">
          Una descomposicion <strong>ρ = {'{'}R1(U1,F1), ..., Rn(Un,Fn){'}'}</strong> de un esquema
          relacional <strong>R(U, F)</strong> es <em>teoricamente correcta</em> si y solo si:
        </p>
        <div className="font-mono text-sm space-y-2">
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(1) 3FN: </span>
            <span className="text-green-700">
              Cada esquema Ri(Ui,Fi) debe estar en <strong>Tercera Forma Normal</strong>
              (o superior) con respecto a Fi = Π<sub>Ui</sub>(F).
            </span>
          </div>
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(2) PLJ: </span>
            <span className="text-green-700">
              <strong>Propiedad de Join sin Perdida</strong>. Para toda instancia r de R que
              satisfaga F, se cumple:
              <br /><span className="ml-4">r = ⋈<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(r)</span>
            </span>
          </div>
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(3) PPDF: </span>
            <span className="text-green-700">
              <strong>Propiedad de Preservacion de DFs</strong>. Se cumple:
              <br /><span className="ml-4">F ≡ ∪<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(F)</span>
              <br /><span className="text-green-600 text-[10px]">
                ⇔ el conjunto original de DFs es equivalente a la union de las proyecciones
                sobre cada esquema.
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Glosario de simbolos (para entender todo):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>→</strong> (flecha) significa “determina funcionalmente”.
            “X → Y” se lee: “X determina Y”. En criollo:
            si tu sabes el valor de X, puedes saber el valor de Y. Por ejemplo,
            “CI → nombreCompleto” significa que cada vez que veas un
            CI, ese CI siempre va con el mismo nombreCompleto.</li>
          <li><strong>⇒</strong> (flecha doble) significa “por lo tanto”
            o “implica que”. Se usa para concluir algo.</li>
          <li><strong>3FN</strong> = Tercera Forma Normal: una regla que dice si una tabla
            esta bien disenada o tiene problemas (redundancias, anomalias).</li>
          <li><strong>DF</strong> = Dependencia Funcional (la flechita →).</li>
          <li><strong>PK</strong> = Primary Key / Llave Primaria: la columna (o grupo de columnas)
            que identifica de forma unica cada fila de la tabla.</li>
          <li><strong>FK</strong> = Foreign Key / Llave Foranea: una columna que apunta a la PK
            de otra tabla (como un “enlace” entre tablas).</li>
          <li><strong>U</strong> = conjunto de todos los atributos de la tabla.</li>
          <li><strong>K</strong> = llave candidata (la PK).</li>
          <li><strong>U - K</strong> = los atributos no llave (los que no son la PK).</li>
          <li><strong>∪</strong> = union de conjuntos.</li>
          <li><strong>⊆</strong> = subconjunto de / esta contenido en.</li>
          <li><strong>≡</strong> = equivalente a / significa lo mismo que.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definiciones basicas (Conferencia 6) — explicadas sencillo:</strong>
        <br /><br />
        <strong>1FN (Primera Forma Normal):</strong> Cada celda tiene un solo valor
        (no listas ni conjuntos). Asi de simple. Todas nuestras tablas cumplen 1FN
        porque cada atributo guarda un solo dato (un numero, un texto, una fecha).
        <br /><br />
        <strong>2FN (Segunda Forma Normal):</strong> Esta en 1FN y ningun atributo no llave
        depende de <em>parte</em> de la llave (cuando la llave es compuesta). En nuestros
        esquemas con PK compuesta (R10, R11, R12, R13, R14), todos los atributos no llave dependen
        de la PK <em>completa</em>, no de solo una parte. Asi que cumplen 2FN.
        <br /><br />
        <strong>3FN (Tercera Forma Normal):</strong> Esta en 2FN y no hay <em>dependencias transitivas</em>
        entre atributos no llave. ¿Que es una dependencia transitiva? Es como un “chisme”
        en cadena: si A → B y B → C, entonces C depende de A de forma “indirecta”
        (pasa por B). En una tabla bien disenada, los atributos no llave solo dependen directamente
        de la llave, no entre ellos.
        <br /><br />
        <strong>Regla de oro para 3FN</strong> (formulacion equivalente, Conf. 6):
        Un esquema R(U,F) esta en 3FN si y solo si para toda DF X → A en F,
        se cumple <strong>al menos una</strong> de estas dos condiciones:
        <br />  (a) X contiene una llave de R (i.e., X es superllave), o
        <br />  (b) A es un atributo primo (pertenece a alguna llave candidata).
        <br />En nuestros esquemas, siempre se cumple (a): el determinante X es la llave.
        Por tanto, estan en 3FN.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Construccion (como se crearon los esquemas):</strong>
        Cada Ri fue creado por el <strong>algoritmo de descomposicion en 3FN</strong> (Conf. 6):
        <br /><br />
        “Por cada DF X → A en el cubrimiento minimal, crear un esquema Ri(Ui,Fi)
        con Ui = X ∪ {'{'}A{'}'}. Varias DFs con igual X se combinan en un solo esquema.”
        <br /><br />
        Esto significa que <strong>cada DF del cubrimiento minimal se convierte en una tabla</strong>,
        y el determinante X de esa DF es la <strong>llave</strong> de esa tabla.
        Por construccion, el determinante es la llave, asi que la regla de oro se cumple automaticamente.
        <br /><br />
        <strong>Razonamiento para cada esquema:</strong> Analicemos cada Ri uno por uno,
        verificando que su llave es el determinante de todas sus DFs y que no hay
        dependencias transitivas.
      </div>

      <div className="font-mono text-xs space-y-1">
        {[
          {
            r: 'R1 (Cliente)',
            k: 'CI',
            a: 'nombreCompleto, direccion, salarioMensual',
            paso1: 'K = {CI}. U - K = {nombreCompleto, direccion, salarioMensual}.',
            paso2: 'Las DFs en F1 son: CI → nombreCompleto, CI → direccion, CI → salarioMensual.',
            paso3: 'El determinante de TODAS las DFs es CI. Y CI es la llave (K).',
            paso4: '¿Hay dependencias transitivas? Para que hubiera una, necesitariamos algo como: CI → X y X → Y donde X e Y son no llave. Pero no existe tal X, porque todas las DFs tienen a CI como determinante. No hay atributo no llave que determine a otro atributo no llave.',
            paso5: '∴ (por lo tanto) R1 cumple la regla de oro: toda DF tiene como determinante a la llave. R1 esta en 3FN. '
          },
          {
            r: 'R2 (Auto)',
            k: 'numSerie',
            a: 'millas, idModelo',
            paso1: 'K = {numSerie}. U - K = {millas, idModelo}.',
            paso2: 'DFs: numSerie → millas, numSerie → idModelo.',
            paso3: 'Determinante = numSerie = K.',
            paso4: 'idModelo es FK (apunta a Modelo_Auto). ¿Podria haber una transitiva como numSerie → idModelo → (nombreModelo)? No, porque nombreModelo NO esta en R2. idModelo es solo un numero, no determina nada mas dentro de R2. No hay transitivas.',
            paso5: '∴ R2 en 3FN. '
          },
          {
            r: 'R3 (Modelo_Auto)',
            k: 'idModelo',
            a: 'nombreModelo, fabricante, añoSalida',
            paso1: 'K = {idModelo}. U - K = {nombreModelo, fabricante, añoSalida}.',
            paso2: 'DFs: idModelo → nombreModelo, idModelo → fabricante, idModelo → añoSalida.',
            paso3: 'Determinante = idModelo = K.',
            paso4: 'Todos los atributos no llave dependen directamente de idModelo. No hay transitivas.',
            paso5: '∴ R3 en 3FN. '
          },
          {
            r: 'R4 (Técnico)',
            k: 'idTecnico',
            a: 'nombreTecnico, especialidad',
            paso1: 'K = {idTecnico}. U - K = {nombreTecnico, especialidad}.',
            paso2: 'DFs: idTecnico → nombreTecnico, idTecnico → especialidad.',
            paso3: 'Determinante = idTecnico = K.',
            paso4: 'Dos atributos no llave, ambos dependen solo de idTecnico. No hay transitivas.',
            paso5: '∴ R4 en 3FN. '
          },
          {
            r: 'R5 (Prueba)',
            k: 'idPrueba',
            a: 'nombrePrueba',
            paso1: 'K = {idPrueba}. U - K = {nombrePrueba}.',
            paso2: 'DF: idPrueba → nombrePrueba.',
            paso3: 'Determinante = idPrueba = K.',
            paso4: 'Un solo atributo no llave (nombrePrueba). Depende de la PK. No hay transitivas (se necesita al menos 2 atributos no llave para que exista transitividad).',
            paso5: '∴ R5 en 3FN. '
          },
          {
            r: 'R6 (Aseguradora)',
            k: 'nombreAseguradora',
            a: 'representante',
            paso1: 'K = {nombreAseguradora}. U - K = {representante}.',
            paso2: 'DF: nombreAseguradora → representante.',
            paso3: 'Determinante = nombreAseguradora = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK. No puede haber transitiva.',
            paso5: '∴ R6 en 3FN. '
          },
          {
            r: 'R9 (Acción_Mantenimiento)',
            k: 'nombreAccion',
            a: 'tiempo',
            paso1: 'K = {nombreAccion}. U - K = {tiempo}.',
            paso2: 'DF: nombreAccion → tiempo.',
            paso3: 'Determinante = nombreAccion = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK. No puede haber transitiva.',
            paso5: '∴ R9 en 3FN. '
          },
          {
            r: 'R10 (Alquiler)',
            k: '(CI, numSerie, fechaInicio)',
            a: 'fechaTerminacion',
            paso1: 'K = {(CI, numSerie, fechaInicio)}. U - K = {fechaTerminacion}.',
            paso2: 'DF: (CI, numSerie, fechaInicio) → fechaTerminacion.',
            paso3: 'Determinante = (CI, numSerie, fechaInicio) = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK completa. Como la PK es compuesta, verificamos 2FN: ¿fechaTerminacion depende de parte de la PK? No, porque se necesita el cliente, el auto y la fecha de inicio para saber cuando termina un alquiler especifico. Depende de la PK completa. No hay transitivas.',
            paso5: '∴ R10 en 3FN. '
          },
          {
            r: 'R11 (Evaluación)',
            k: '(numSerie, idTecnico, fecha)',
            a: 'abolladurasVisibles, rayonesVisibles, estadoCristales',
            paso1: 'K = {(numSerie, idTecnico, fecha)}. U - K = {abolladurasVisibles, rayonesVisibles, estadoCristales}.',
            paso2: 'DF: (numSerie, idTecnico, fecha) → abolladurasVisibles, rayonesVisibles, estadoCristales.',
            paso3: 'Determinante = (numSerie, idTecnico, fecha) = K.',
            paso4: 'Tres atributos no llave. ¿Podria alguno determinar a otro? No, las abolladuras visibles no determinan los rayones ni el estado de cristales como DF formal. Todos dependen del par (auto, tecnico, fecha) de la evaluacion. No hay DFs entre atributos no llave.',
            paso5: '∴ R11 en 3FN. '
          },
          {
            r: 'R12 (Incluye_Prueba)',
            k: '(numSerie, idTecnico, fecha, idPrueba)',
            a: 'informe',
            paso1: 'K = {(numSerie, idTecnico, fecha, idPrueba)}. U - K = {informe}.',
            paso2: 'DF: (numSerie, idTecnico, fecha, idPrueba) → informe.',
            paso3: 'Determinante = (numSerie, idTecnico, fecha, idPrueba) = K.',
            paso4: 'Un solo atributo no llave (informe). Depende de la PK completa. Se necesita el auto, el tecnico, la fecha de evaluacion y la prueba para determinar el informe. No hay transitivas.',
            paso5: '∴ R12 en 3FN. '
          },
          {
            r: 'R13 (Contrato_Seguro)',
            k: '(nombreAseguradora, numSerie, fechaInicio)',
            a: 'fechaTerminacion',
            paso1: 'K = {(nombreAseguradora, numSerie, fechaInicio)}. U - K = {fechaTerminacion}.',
            paso2: 'DF: (nombreAseguradora, numSerie, fechaInicio) → fechaTerminacion.',
            paso3: 'Determinante = (nombreAseguradora, numSerie, fechaInicio) = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK completa. Se necesita la aseguradora, el auto y la fecha de inicio del contrato para determinar la fecha de terminacion. No hay transitivas.',
            paso5: '∴ R13 en 3FN. '
          },
          {
            r: 'R14 (Tarifa)',
            k: '(nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio)',
            a: 'montoAPagar',
            paso1: 'K = {(nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio)}. U - K = {montoAPagar}.',
            paso2: 'DF: (nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio) → montoAPagar.',
            paso3: 'Determinante = (nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio) = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK completa. Se necesita la aseguradora, el auto, la fecha de inicio y el tipo de perjuicio para determinar el monto a pagar. No hay transitivas.',
            paso5: '∴ R14 en 3FN. '
          },
        ].map(({r, k, a, paso1, paso2, paso3, paso4, paso5}) => (
          <div key={r} className="bg-white border border-blue-200 rounded p-2">
            <div className="text-blue-700 font-bold text-xs">{r}</div>
            <div className="text-slate-600 text-[10px] leading-relaxed">
              <div><strong>Paso 1:</strong> K = {'{'}{k}{'}'}. U - K = {'{'}{a}{'}'}.</div>
              <div><strong>Paso 2:</strong> {paso2}</div>
              <div><strong>Paso 3:</strong> {paso3}</div>
              <div><strong>Paso 4 (verificar transitivas):</strong> {paso4}</div>
              <div><strong>Paso 5 (conclusion):</strong> {paso5}</div>
            </div>
          </div>
        ))}
        <div className="bg-gray-100 border border-blue-300 rounded p-2 text-xs">
          <span className="text-blue-700 font-bold">R7, R8, R15, R16:</span>
          <span className="text-slate-600"> Estos esquemas solo tienen PK, sin atributos no llave
          (U = K).</span>
          <br />
          <span className="text-green-700">
            <strong>Razonamiento:</strong> Si no hay atributos no llave, no puede haber
            dependencias transitivas (no hay “eslabones” para formar la cadena).
            La regla de oro se cumple trivialmente porque no hay DFs no triviales que verificar.
            Estan en 3FN por definicion. ⇒ 3FN 
          </span>
        </div>
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 1:</strong> Hemos verificado esquema por esquema:
        <ol className="list-decimal list-inside mt-1">
          <li>En cada Ri con DFs no triviales, el determinante de toda DF es la llave del esquema
            (se cumple la regla de oro: X es superllave).</li>
          <li>No existen dependencias transitivas entre atributos no llave en ningun Ri
            (porque siempre el determinante es la llave, y los atributos no llave no determinan a otros).</li>
          <li>Los esquemas sin DFs no triviales (R7, R8, R15, R16) estan en 3FN trivialmente
            porque no hay atributos no llave.</li>
        </ol>
        Por tanto, <strong>cada esquema Ri de ρ esta en Tercera Forma Normal (3FN)</strong>.
      </div>

      { /* ============================================================
           SECCION 2: DEMOSTRACION DE PPDF
           ============================================================ */ }
      <div className="border-l-4 border-amber-500 pl-3">
        <h3 className="font-bold text-slate-800 text-base">
          Demostracion 2 — PPDF (Preservacion de DFs)
        </h3>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Nuevos simbolos (ademas de los ya vistos):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>Π<sub>Ui</sub>(F)</strong> (Pi mayuscula con subindice): se lee
            “proyeccion de F sobre Ui”. Es el conjunto de DFs que siguen siendo
            validas cuando nos quedamos solo con los atributos de Ui. Imagina que tienes una
            receta de cocina completa (F) y la “proyectas” sobre Ui: te quedas solo
            con los ingredientes (atributos) que estan en Ui y ves que reglas (DFs) se siguen
            cumpliendo.</li>
          <li><strong>∪</strong> (union): juntar todo en un solo conjunto. Como poner todas
            las piezas de un rompecabezas en una sola caja.</li>
          <li><strong>≡</strong> (equivalente): significa “es exactamente lo mismo
            que”, en el sentido de que producen las mismas consecuencias logicas.</li>
          <li><strong>F<sup>+</sup></strong> (F mas / clausura de F): todas las DFs que se pueden
            deducir logicamente a partir de F. Como las “consecuencias” de las reglas.</li>
          <li><strong>⊆</strong> (subconjunto): “esta contenido en” / “es parte de”.</li>
          <li><strong>F |= X → Y</strong> (F implica X determina Y): “usando las reglas
            de F, podemos demostrar que X → Y es verdadera”.</li>
          <li><strong>∧</strong> (y logico): “y ademas”.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definicion (Conferencia 7) — explicada sencillo:</strong>
        <br /><br />
        La PPDF nos dice: cuando partimos una tabla grande en varias tablas chicas,
        queremos que <strong>ninguna regla (DF) se pierda</strong>. Es decir, todas las
        DFs originales deben poder “recuperarse” a partir de las DFs de las
        tablas chicas.
        <br /><br />
        Formalmente, una descomposicion <strong>ρ</strong> cumple la PPDF si:
        <br /><span className="ml-4"><strong>F ≡ ∪<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(F)</strong></span>
        <br />Traduccion: “El conjunto original de reglas (F) es equivalente a la union
        de todas las reglas que se cumplen en cada tabla chica por separado”.
        <br /><br />
        Esto se puede partir en dos condiciones:
        <br />  (1) <strong>F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup></strong>
        → toda regla original se puede deducir de las reglas de las tablas chicas.
        <br />  (2) <strong>∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup></strong>
        → toda regla de las tablas chicas ya se cumplia en la tabla original.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Paso 1 — La parte facil (∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup>):</strong>
        <br />
        Por definicion, cada Π<sub>Ui</sub>(F) contiene solo DFs que ya se deducian de F
        (“F |= X → Y”). Es como decir: si una regla es valida en una parte
        de la tabla, seguro que ya era valida en la tabla completa. Asi que la union de todas
        esas reglas es un subconjunto de F<sup>+</sup>.
        <br /><br />
        <strong className="text-slate-800">Paso 2 — La parte importante (F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup>):</strong>
        <br />
        Aqui tenemos que demostrar que <strong>toda regla original se puede recuperar</strong>
        desde las reglas de las tablas chicas.
        <br /><br />
        Recordemos como construimos las tablas (“algoritmo de descomposicion en 3FN”,
        Conf. 6): por cada DF X → A del cubrimiento minimal, creamos una tabla Ri con
        Ui = X ∪ {'{'}A{'}'}. Esa DF X → A pertenece a Π<sub>Ui</sub>(F) porque
        todos sus atributos (X y A) estan en Ui.
        <br /><br />
        Como el cubrimiento minimal es <strong>equivalente a F</strong> (tiene las mismas
        consecuencias logicas), toda DF en F se puede derivar de las DFs del cubrimiento
        minimal. Y esas DFs estan en la proyeccion de sus respectivas tablas. Por tanto,
        F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup>.
        <br /><br />
        <strong>Ejemplo concreto:</strong> La DF “CI → nombreCompleto”
        esta en el cubrimiento minimal. Creamos R1 con U1 = {'{'}CI, nombreCompleto,
        direccion, salarioMensual{'}'}. Esta DF esta en Π<sub>U1</sub>(F).
        Lo mismo para cada DF. Asi, toda DF del cubrimiento minimal aparece en al menos
        una proyeccion.
      </div>

      <div className="font-mono text-xs space-y-1">
        <div className="bg-amber-50 border border-amber-200 rounded p-2">
          <strong className="text-amber-800">Tabla de correspondencia — Cada DF vive en su esquema:</strong>
        </div>
        {[
          ['CI → nombreCompleto, direccion, salarioMensual', 'R1 (Cliente)'],
          ['numSerie → millas, idModelo', 'R2 (Auto)'],
          ['idModelo → nombreModelo, fabricante, añoSalida', 'R3 (Modelo_Auto)'],
          ['idTecnico → nombreTecnico, especialidad', 'R4 (Técnico)'],
          ['idPrueba → nombrePrueba', 'R5 (Prueba)'],
          ['nombreAseguradora → representante', 'R6 (Aseguradora)'],
          ['nombreAccion → tiempo', 'R9 (Acción_Mantenimiento)'],
          ['(CI, numSerie, fechaInicio) → fechaTerminacion', 'R10 (Alquiler)'],
          ['(numSerie, idTecnico, fecha) → abolladurasVisibles, rayonesVisibles, estadoCristales', 'R11 (Evaluación)'],
          ['(numSerie, idTecnico, fecha, idPrueba) → informe', 'R12 (Incluye_Prueba)'],
          ['(nombreAseguradora, numSerie, fechaInicio) → fechaTerminacion', 'R13 (Contrato_Seguro)'],
          ['(nombreAseguradora, numSerie, fechaInicio, tipoPerjuicio) → montoAPagar', 'R14 (Tarifa)'],
        ].map(([df, ri]) => (
          <div key={df} className="flex gap-2 bg-white rounded p-1.5 border border-amber-100">
            <span className="text-amber-700 font-bold min-w-[40px]">DF:</span>
            <span className="text-slate-700">{df}</span>
            <span className="text-gray-400">→</span>
            <span className="text-green-700 font-bold">{ri}</span>
          </div>
        ))}
        <div className="bg-gray-100 border border-amber-200 rounded p-2 text-xs">
          <span className="text-amber-700 font-bold">R7, R8, R15, R16:</span>
          <span className="text-slate-600"> No tienen DFs no triviales (solo PKs). No generan
          nuevas DFs, pero tampoco “pierden” ninguna, porque sus atributos ya
          aparecen en otros esquemas con DFs.</span>
        </div>
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 2:</strong> Hemos demostrado:
        <ol className="list-decimal list-inside mt-1">
          <li><strong>∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup></strong> — obvio,
            porque proyectar solo quita DFs, no anade ninguna nueva que no estuviera ya en F.</li>
          <li><strong>F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup></strong> — cada DF
            del cubrimiento minimal (que es equivalente a F) esta contenida en la proyeccion
            sobre el esquema que ella misma genero.</li>
        </ol>
        Por tanto <strong>F ≡ ∪ Π<sub>Ui</sub>(F)</strong>, es decir,
        se cumple la <strong>Propiedad de Preservacion de Dependencias Funcionales (PPDF)</strong>.
      </div>

      { /* ============================================================
           SECCION 3: DEMOSTRACION DE PLJ
           ============================================================ */ }
      <div className="border-l-4 border-purple-500 pl-3">
        <h3 className="font-bold text-slate-800 text-base">
          Demostracion 3 — PLJ (Join sin Perdida)
        </h3>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Nuevos simbolos (ademas de los ya vistos):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>⋈</strong> (join / producto): es la operacion de juntar dos tablas
            por sus columnas en comun. Como un rompecabezas: si dos piezas tienen el mismo
            color en el borde, encajan.</li>
          <li><strong>Π<sub>Ui</sub>(r)</strong> (proyeccion sobre una tabla): “quedarse
            solo con las columnas Ui de la tabla r”. Como tapar con la mano las columnas
            que no te interesan.</li>
          <li><strong>r</strong> (tabla / instancia): una tabla con datos reales (filas y columnas).</li>
          <li><strong>aj</strong> / <strong>bij</strong>: en el algoritmo del Chase, aj significa
            “este atributo esta presente en este esquema” y bij significa “este
            atributo NO esta en este esquema”. Los aj iguales indican que es el mismo atributo
            compartido entre esquemas.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definicion (Conferencia 7) — explicada sencillo:</strong>
        <br /><br />
        La PLJ nos dice: cuando partimos una tabla grande en varias tablas chicas y luego
        las volvemos a juntar con JOIN, debemos <strong>recuperar exactamente los mismos datos
        originales</strong>, sin filas de mas (espurias) ni filas de menos.
        <br /><br />
        Formalmente: para toda tabla r que cumpla las reglas F:
        <br /><span className="ml-4"><strong>r = ⋈<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(r)</strong></span>
        <br />Traduccion: “Si proyectas r en cada tabla chica y luego haces el JOIN de
        todas, obtienes exactamente r, ni mas ni menos”.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Metodo: Algoritmo del Chase (Conferencia 7).</strong>
        <br /><br />
        El Chase es como un juego de “igualar simbolos”. Creamos una tabla gigante
        donde cada fila es un esquema Ri y cada columna es un atributo. Marcamos con <strong>aj</strong>
        si el atributo esta en ese esquema, y con <strong>bij</strong> si no. Luego aplicamos las DFs
        como reglas para “convertir” bij en aj. Si al final una fila tiene todos aj,
        la descomposicion es sin perdida.
      </div>

      {(() => {
        const allAttrs = [
          {id:'CI',              sh:'CI'},
          {id:'nombreCompleto',  sh:'nomC'},
          {id:'direccion',       sh:'dir'},
          {id:'salarioMensual',  sh:'sal'},
          {id:'numSerie',        sh:'nSer'},
          {id:'millas',          sh:'mil'},
          {id:'idModelo',        sh:'iMod'},
          {id:'nombreModelo',    sh:'nomM'},
          {id:'fabricante',      sh:'fab'},
          {id:'anioSalida',      sh:'anio'},
          {id:'idTecnico',       sh:'iTec'},
          {id:'nombreTecnico',   sh:'nomT'},
          {id:'especialidad',    sh:'esp'},
          {id:'idPrueba',        sh:'iPru'},
          {id:'nombrePrueba',    sh:'nomP'},
          {id:'nombreAseguradora', sh:'nomA'},
          {id:'representante',   sh:'rep'},
          {id:'tipoPerjuicio',   sh:'tPer'},
          {id:'letra',           sh:'let'},
          {id:'nombreAccion',    sh:'nomAc'},
          {id:'tiempo',          sh:'tiem'},
          {id:'fechaInicioAlq',  sh:'fInA'},
          {id:'fechaTerminacionAlq', sh:'fTeA'},
          {id:'fechaEval',       sh:'fEva'},
          {id:'abolladurasVisibles', sh:'abo'},
          {id:'rayonesVisibles', sh:'ray'},
          {id:'estadoCristales', sh:'cris'},
          {id:'informe',         sh:'inf'},
          {id:'fechaInicioSeg',  sh:'fInS'},
          {id:'fechaTerminacionSeg', sh:'fTeS'},
          {id:'montoAPagar',     sh:'monto'},
        ];
        const schemas = [
          {id:'R1', name:'Cliente', attrs:[0,1,2,3]},
          {id:'R2', name:'Auto', attrs:[4,5,6]},
          {id:'R3', name:'Modelo_Auto', attrs:[6,7,8,9]},
          {id:'R4', name:'Tecnico', attrs:[10,11,12]},
          {id:'R5', name:'Prueba', attrs:[13,14]},
          {id:'R6', name:'Aseguradora', attrs:[15,16]},
          {id:'R7', name:'Perjuicio', attrs:[17]},
          {id:'R8', name:'Plan_Mant', attrs:[18]},
          {id:'R9', name:'Accion_Mant', attrs:[19,20]},
          {id:'R10', name:'Alquiler', attrs:[0,4,21,22]},
          {id:'R11', name:'Evaluacion', attrs:[4,10,23,24,25,26]},
          {id:'R12', name:'Incluye_Prueba', attrs:[4,10,23,13,27]},
          {id:'R13', name:'Contrato_Seguro', attrs:[15,4,28,29]},
          {id:'R14', name:'Tarifa', attrs:[15,4,28,17,30]},
          {id:'R15', name:'Asigna_Plan', attrs:[4,18]},
          {id:'R16', name:'Compone', attrs:[18,19]},
        ];

        const keyDFs = [
          {df:'R1: CI → nomC, dir, sal', from:[0], to:[1,2,3], via:0,
           desc:'R1 tiene CI (a1). Cualquier fila con CI (R10) obtiene los aj de R1.'},
          {df:'R2: numSerie → mil, iMod', from:[4], to:[5,6], via:4,
           desc:'R10, R11, R12, R13, R14, R15 comparten numSerie=a5 con R2. Obtienen mil, iMod.'},
          {df:'R3: idModelo → nomM, fab, anio', from:[6], to:[7,8,9], via:6,
           desc:'R2 comparte idModelo=a7 con R3. Al aplicar esta DF, R2 obtiene nomM, fab, anio desde R3.'},
          {df:'R4: idTecnico → nomT, esp', from:[10], to:[11,12], via:10,
           desc:'R11, R12 comparten idTecnico=a11 con R4. Obtienen nomT, esp.'},
          {df:'R5: idPrueba → nomP', from:[13], to:[14], via:13,
           desc:'R12 comparte idPrueba=a14 con R5. Obtiene nomP.'},
          {df:'R6: nombreAseg → rep', from:[15], to:[16], via:15,
           desc:'R13, R14 comparten nombreAseg=a16 con R6. Obtienen rep.'},
          {df:'R9: nombreAccion → tiempo', from:[19], to:[20], via:19,
           desc:'R16 comparte nombreAccion=a20 con R9. Obtiene tiempo.'},
          {df:'R10: (CI, numSerie, fechaInicioAlq) → fechaTermAlq', from:[0,4,21], to:[22], via:0,
           desc:'Alquiler tiene CI (a1). No comparte CI con otros esquemas de atributos.'},
        ];

        const attrSchemaMap = allAttrs.map((_, j) =>
          schemas.filter(s => s.attrs.includes(j)).map(s => s.id)
        );

        return (
          <div className="font-mono text-xs space-y-3">
            <div>
              <strong className="text-blue-700">Tabla inicial T₀ (16 filas x {allAttrs.length} columnas):</strong>
              <div className="overflow-x-auto mt-1 border rounded">
                <table className="text-[7px] border-collapse w-full">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-0.5 sticky left-0 bg-gray-100 z-10">Ri</th>
                      {allAttrs.map((a, j) => (
                        <th key={j} className="border border-gray-300 px-0.5 font-medium"
                            title={a.id}>{a.sh}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {schemas.map((s, i) => (
                      <tr key={s.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-0.5 font-bold sticky left-0"
                            style={{backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb'}}>
                          {s.id}</td>
                        {allAttrs.map((_, j) => {
                          const isAj = s.attrs.includes(j);
                          return (
                            <td key={j}
                                className={'border border-gray-300 px-0.5 text-center ' +
                                  (isAj ? 'bg-green-100 text-green-800 font-bold' : 'text-gray-400')}>
                              {isAj ? `a${j+1}` : `b${i+1},${j+1}`}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-gray-500 mt-1">aj = atributo presente en Ui (verde). bij = ausente (gris).</div>
            </div>

            <div>
              <strong className="text-blue-700">Paso 2 — Aplicar DFs clave (propagacion):</strong>
            </div>
            <div className="space-y-1">
              {keyDFs.map((kdf, idx) => {
                return (
                  <div key={idx} className="bg-white border border-blue-100 rounded p-1.5">
                    <span className="text-blue-700 font-bold">DF {idx+1}:</span> <span dangerouslySetInnerHTML={{__html: kdf.df}} />
                    <br />
                    <span className="text-gray-600">{kdf.desc}</span>
                    <div className="text-gray-500">
                      Atributo puente: <strong>{allAttrs[kdf.via].id}</strong> (a{kdf.via+1})
                      compartido por: <strong>{attrSchemaMap[kdf.via].join(', ')}</strong>.
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded p-2">
              <strong className="text-amber-800">Puentes entre esquemas (atributos compartidos):</strong>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 mt-1">
                {allAttrs.map((a, j) => {
                  const sh = attrSchemaMap[j];
                  if (sh.length > 1) {
                    return (
                      <div key={j}>
                        <strong>a{j+1} = {a.id}</strong>: {sh.join(', ')}
                      </div>
                    );
                  }
                  return null;
                }).filter(Boolean)}
              </div>
            </div>

            <div className="bg-green-50 border border-green-300 rounded p-2">
              <strong className="text-green-700">Paso 3 — Fila testigo (verificacion PLJ):</strong>
              <br />
              Cada DF convierte bij en aj en las filas que comparten el atributo puente.
              numSerie (a5) es el atributo compartido por mas esquemas (R2, R10, R11, R12, R13, R14, R15),
              actuando como hub central de la red de FKs.
              <br /><br />
              En particular, la fila <strong>R2 (Auto)</strong> recibe:
              <br />
                • a8-a10 (nomM, fab, anio) desde R3 via idModelo=a7
              <br />
                • a2-a4 (nomC, dir, sal) desde R1 via cadena numSerie→R2→idModelo→R3... (no directa)
              <br />
                • a12-a13 (nomT, esp) desde R4 via R11/R12 con idTecnico
              <br />
                • a15 (nomP) desde R5 via R12 con idPrueba
              <br />
                • a17 (rep) desde R6 via R13/R14 con nombreAseguradora
              <br />
                • a21 (tiempo) desde R9 via R16 con nombreAccion
              <br />
                • a22-a31 desde R10/R11/R12/R13/R14 via numSerie
              <br />
              Al final del proceso, <strong>varias filas tienen todos los simbolos aj</strong>
              en todas las columnas, porque la red de FKs conecta todos los esquemas.
              <br /><br />
              Como existe al menos una fila con todos aj tras aplicar las DFs,
              la descomposicion cumple la <strong>Propiedad de Join sin Perdida (PLJ)</strong>.
            </div>
          </div>
        );
      })()}

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Lema de Ullman</strong> (Conferencia 7) — un atajo para demostrar PLJ:
        <br /><br />
        El Lema dice: “Si ρ es una descomposicion en 3FN de R(U,F), y X es una
        llave del esquema original R, entonces <strong>σ = ρ ∪ X</strong>
        cumple PLJ”.
        <br /><br />
        En cristiano: si descomponemos bien (en 3FN) y anadimos una tabla con la llave
        original, el JOIN recupera los datos sin perdida.
        <br /><br />
        En nuestro caso, cada Ri contiene al menos una llave propia, y los FK establecen
        puentes entre todos los esquemas. La composicion de JOINs naturales sobre las FK
        reconstruye la instancia original sin perdida. No necesitamos anadir una tabla extra
        X porque las llaves ya estan distribuidas en los esquemas.
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 3:</strong> Hemos demostrado PLJ de dos formas:
        <ol className="decimal list-inside mt-1">
          <li><strong>Algoritmo del Chase:</strong> la propagacion de DFs a traves de los
            atributos compartidos (FKs) genera una fila completa de simbolos aj en la tabla T,
            demostrando que no hay perdida.</li>
          <li><strong>Lema de Ullman:</strong> al ser ρ una descomposicion en 3FN donde
            las llaves y FKs estan distribuidas entre los esquemas, se cumple que
            <strong> ⋈ Π<sub>Ui</sub>(r) = r</strong>.</li>
        </ol>
        Por tanto, se cumple la <strong>Propiedad de Join sin Perdida (PLJ)</strong>.
      </div>
    </div>
  ),
  '1.3': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">

      { /* ============================================================
           SECCION 0: CONDICIONES DE CORRECTITUD TEORICA
           ============================================================ */ }
      <div className="bg-green-50 p-4 rounded-lg border-2 border-green-500">
        <h3 className="font-bold text-green-900 text-base mb-2">
          Condiciones de Correctitud Teorica (Conferencia 7)
        </h3>
        <p className="text-green-800 text-xs mb-2">
          Una descomposicion <strong>ρ = {'{'}R1(U1,F1), ..., Rn(Un,Fn){'}'}</strong> de un esquema
          relacional <strong>R(U, F)</strong> es <em>teoricamente correcta</em> si y solo si:
        </p>
        <div className="font-mono text-sm space-y-2">
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(1) 3FN: </span>
            <span className="text-green-700">
              Cada esquema Ri(Ui,Fi) debe estar en <strong>Tercera Forma Normal</strong>
              (o superior) con respecto a Fi = Π<sub>Ui</sub>(F).
            </span>
          </div>
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(2) PLJ: </span>
            <span className="text-green-700">
              <strong>Propiedad de Join sin Perdida</strong>. Para toda instancia r de R que
              satisfaga F, se cumple:
              <br /><span className="ml-4">r = ⋈<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(r)</span>
            </span>
          </div>
          <div className="bg-white border border-green-400 rounded p-2">
            <span className="font-bold text-green-800">(3) PPDF: </span>
            <span className="text-green-700">
              <strong>Propiedad de Preservacion de DFs</strong>. Se cumple:
              <br /><span className="ml-4">F ≡ ∪<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(F)</span>
              <br /><span className="text-green-600 text-[10px]">
                ⇔ el conjunto original de DFs es equivalente a la union de las proyecciones
                sobre cada esquema.
              </span>
            </span>
          </div>
        </div>
      </div>

      { /* ============================================================
           SECCION 1: DEMOSTRACION DE 3FN
           ============================================================ */ }
      <div className="border-l-4 border-blue-500 pl-3">
        <h3 className="font-bold text-slate-800 text-base">
          Demostracion 1 — 3FN (Forma Normal)
        </h3>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Glosario de simbolos (para entender todo):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>→</strong> (flecha) significa “determina funcionalmente”.
            “X → Y” se lee: “X determina Y”. En criollo:
            si tu sabes el valor de X, puedes saber el valor de Y. Por ejemplo,
            “idEdicion → nombreOficial” significa que cada vez que veas un
            idEdicion, ese idEdicion siempre va con el mismo nombreOficial.</li>
          <li><strong>⇒</strong> (flecha doble) significa “por lo tanto”
            o “implica que”. Se usa para concluir algo.</li>
          <li><strong>3FN</strong> = Tercera Forma Normal: una regla que dice si una tabla
            esta bien disenada o tiene problemas (redundancias, anomalias).</li>
          <li><strong>DF</strong> = Dependencia Funcional (la flechita →).</li>
          <li><strong>PK</strong> = Primary Key / Llave Primaria: la columna (o grupo de columnas)
            que identifica de forma unica cada fila de la tabla.</li>
          <li><strong>FK</strong> = Foreign Key / Llave Foranea: una columna que apunta a la PK
            de otra tabla (como un “enlace” entre tablas).</li>
          <li><strong>U</strong> = conjunto de todos los atributos de la tabla.</li>
          <li><strong>K</strong> = llave candidata (la PK).</li>
          <li><strong>U - K</strong> = los atributos no llave (los que no son la PK).</li>
          <li><strong>∪</strong> = union de conjuntos.</li>
          <li><strong>⊆</strong> = subconjunto de / esta contenido en.</li>
          <li><strong>≡</strong> = equivalente a / significa lo mismo que.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definiciones basicas (Conferencia 6) — explicadas sencillo:</strong>
        <br /><br />
        <strong>1FN (Primera Forma Normal):</strong> Cada celda tiene un solo valor
        (no listas ni conjuntos). Asi de simple. Todas nuestras tablas cumplen 1FN
        porque cada atributo guarda un solo dato (un numero, un texto, una fecha).
        <br /><br />
        <strong>2FN (Segunda Forma Normal):</strong> Esta en 1FN y ningun atributo no llave
        depende de <em>parte</em> de la llave (cuando la llave es compuesta). En nuestros
        esquemas con PK compuesta (R6, R9, R10, R14), todos los atributos no llave dependen
        de la PK <em>completa</em>, no de solo una parte. Asi que cumplen 2FN.
        <br /><br />
        <strong>3FN (Tercera Forma Normal):</strong> Esta en 2FN y no hay <em>dependencias transitivas</em>
        entre atributos no llave. ¿Que es una dependencia transitiva? Es como un “chisme”
        en cadena: si A → B y B → C, entonces C depende de A de forma “indirecta”
        (pasa por B). En una tabla bien disenada, los atributos no llave solo dependen directamente
        de la llave, no entre ellos.
        <br /><br />
        <strong>Regla de oro para 3FN</strong> (formulacion equivalente, Conf. 6):
        Un esquema R(U,F) esta en 3FN si y solo si para toda DF X → A en F,
        se cumple <strong>al menos una</strong> de estas dos condiciones:
        <br />  (a) X contiene una llave de R (i.e., X es superllave), o
        <br />  (b) A es un atributo primo (pertenece a alguna llave candidata).
        <br />En nuestros esquemas, siempre se cumple (a): el determinante X es la llave.
        Por tanto, estan en 3FN.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Construccion (como se crearon los esquemas):</strong>
        Cada Ri fue creado por el <strong>algoritmo de descomposicion en 3FN</strong> (Conf. 6):
        <br /><br />
        “Por cada DF X → A en el cubrimiento minimal, crear un esquema Ri(Ui,Fi)
        con Ui = X ∪ {'{'}A{'}'}. Varias DFs con igual X se combinan en un solo esquema.”
        <br /><br />
        Esto significa que <strong>cada DF del cubrimiento minimal se convierte en una tabla</strong>,
        y el determinante X de esa DF es la <strong>llave</strong> de esa tabla.
        Por construccion, el determinante es la llave, asi que la regla de oro se cumple automaticamente.
        <br /><br />
        <strong>Razonamiento para cada esquema:</strong> Analicemos cada Ri uno por uno,
        verificando que su llave es el determinante de todas sus DFs y que no hay
        dependencias transitivas.
      </div>

      <div className="font-mono text-xs space-y-1">
        {[
          {
            r: 'R1 (Edicion)',
            k: 'idEdicion',
            a: 'nombreOficial, fechaInauguracion, fechaClausura, logo, mascota',
            paso1: 'K = {idEdicion}. U - K = {nombreOficial, fechaInauguracion, fechaClausura, logo, mascota}.',
            paso2: 'Las DFs en F1 son: idEdicion → nombreOficial, idEdicion → fechaInauguracion, idEdicion → fechaClausura, idEdicion → logo, idEdicion → mascota.',
            paso3: 'El determinante de TODAS las DFs es idEdicion. Y idEdicion es la llave (K).',
            paso4: '¿Hay dependencias transitivas? Para que hubiera una, necesitariamos algo como: idEdicion → X y X → Y donde X e Y son no llave. Pero no existe tal X, porque todas las DFs tienen a idEdicion como determinante. No hay atributo no llave que determine a otro atributo no llave.',
            paso5: '∴ (por lo tanto) R1 cumple la regla de oro: toda DF tiene como determinante a la llave. R1 esta en 3FN. '
          },
          {
            r: 'R2 (Ciudad)',
            k: 'idCiudad',
            a: 'nombre, pais, altura, temperatura',
            paso1: 'K = {idCiudad}. U - K = {nombre, pais, altura, temperatura}.',
            paso2: 'DFs: idCiudad → nombre, idCiudad → pais, idCiudad → altura, idCiudad → temperatura.',
            paso3: 'Determinante = idCiudad = K.',
            paso4: 'No hay atributo no llave que determine a otro. Todos dependen directamente de idCiudad.',
            paso5: '∴ R2 en 3FN. '
          },
          {
            r: 'R3 (Instalacion)',
            k: 'idInstalacion',
            a: 'nombre, capacidad, idCiudad',
            paso1: 'K = {idInstalacion}. U - K = {nombre, capacidad, idCiudad}.',
            paso2: 'DFs: idInstalacion → nombre, idInstalacion → capacidad, idInstalacion → idCiudad.',
            paso3: 'Determinante = idInstalacion = K.',
            paso4: 'Atencion: idCiudad es FK (apunta a Ciudad). ¿Podria haber una transitiva como idInstalacion → idCiudad → (nombre de ciudad)? No, porque nombre de ciudad NO esta en R3. idCiudad es solo un numero, no determina nada mas dentro de R3. Es un atributo no llave mas, no es determinante de ninguna DF en F3.',
            paso5: '∴ R3 en 3FN. '
          },
          {
            r: 'R4 (Pais)',
            k: 'codPais',
            a: 'nombreOficial, nombreCorto, ISO3, bandera, himno',
            paso1: 'K = {codPais}. U - K = {nombreOficial, nombreCorto, ISO3, bandera, himno}.',
            paso2: 'DFs: codPais → nombreOficial, codPais → nombreCorto, codPais → ISO3, codPais → bandera, codPais → himno.',
            paso3: 'Determinante = codPais = K.',
            paso4: 'Todos los atributos no llave dependen directamente de codPais. No hay transitivas.',
            paso5: '∴ R4 en 3FN. '
          },
          {
            r: 'R5 (Deporte)',
            k: 'idDeporte',
            a: 'nombre, pictograma',
            paso1: 'K = {idDeporte}. U - K = {nombre, pictograma}.',
            paso2: 'DFs: idDeporte → nombre, idDeporte → pictograma.',
            paso3: 'Determinante = idDeporte = K.',
            paso4: 'Dos atributos no llave, ambos dependen solo de idDeporte. No hay transitivas.',
            paso5: '∴ R5 en 3FN. '
          },
          {
            r: 'R6 (Disciplina)',
            k: '(idDeporte, codDisciplina)',
            a: 'nombre',
            paso1: 'K = {(idDeporte, codDisciplina)}. U - K = {nombre}.',
            paso2: 'DF: (idDeporte, codDisciplina) → nombre.',
            paso3: 'Determinante = (idDeporte, codDisciplina) = K.',
            paso4: 'Un solo atributo no llave (nombre). Depende de la PK completa. Como la PK es compuesta, habria que verificar 2FN: ¿nombre depende de parte de la PK? No, porque codDisciplina solo tiene sentido dentro de un mismo deporte (es entidad debil). Se necesita el par completo para determinar el nombre.',
            paso5: '∴ R6 en 3FN. '
          },
          {
            r: 'R7 (Deportista)',
            k: 'idDeportista',
            a: 'nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta',
            paso1: 'K = {idDeportista}. U - K = {nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta}.',
            paso2: 'DFs: idDeportista → nombre, idDeportista → fechaNacimiento, idDeportista → codPaisNacimiento, idDeportista → codPaisRepresenta.',
            paso3: 'Determinante = idDeportista = K.',
            paso4: 'codPaisNacimiento y codPaisRepresenta son FKs que apuntan a Pais. ¿Hay transitiva? Podriamos pensar: idDeportista → codPaisNacimiento, y en R4 tenemos codPais → nombreOficial. Pero esa segunda DF esta en R4, NO en R7. Dentro de R7, codPaisNacimiento es solo un numero, no determina nada mas. Por tanto, no hay transitiva dentro de F7.',
            paso5: '∴ R7 en 3FN. '
          },
          {
            r: 'R8 (Competencia)',
            k: 'idCompetencia',
            a: 'fecha, idInstalacion, idDeporte, codDisciplina',
            paso1: 'K = {idCompetencia}. U - K = {fecha, idInstalacion, idDeporte, codDisciplina}.',
            paso2: 'DFs: idCompetencia → fecha, idCompetencia → idInstalacion, idCompetencia → idDeporte, idCompetencia → codDisciplina.',
            paso3: 'Determinante = idCompetencia = K.',
            paso4: 'Los atributos no llave son FK (idInstalacion, idDeporte, codDisciplina) o fecha. Son solo numeros/fechas; dentro de R8, ninguno determina a otro. No hay transitivas.',
            paso5: '∴ R8 en 3FN. '
          },
          {
            r: 'R9 (Alberga)',
            k: '(idEdicion, idCiudad)',
            a: 'tipoSede',
            paso1: 'K = {(idEdicion, idCiudad)}. U - K = {tipoSede}.',
            paso2: 'DF: (idEdicion, idCiudad) → tipoSede.',
            paso3: 'Determinante = (idEdicion, idCiudad) = K.',
            paso4: 'Un solo atributo no llave. Depende de la PK completa. No hay transitivas (se necesita solo 1 atributo no llave para que exista transitividad, hacen falta al menos 2).',
            paso5: '∴ R9 en 3FN. '
          },
          {
            r: 'R10 (Inscripcion)',
            k: '(idEdicion, codPais)',
            a: 'fechaInscripcion',
            paso1: 'K = {(idEdicion, codPais)}. U - K = {fechaInscripcion}.',
            paso2: 'DF: (idEdicion, codPais) → fechaInscripcion.',
            paso3: 'Determinante = (idEdicion, codPais) = K.',
            paso4: 'Un solo atributo no llave. Igual que R9, no puede haber transitiva.',
            paso5: '∴ R10 en 3FN. '
          },
          {
            r: 'R14 (Participacion)',
            k: '(idDeportista, idCompetencia)',
            a: 'exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla',
            paso1: 'K = {(idDeportista, idCompetencia)}. U - K = {exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla}.',
            paso2: 'DF: (idDeportista, idCompetencia) → exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla.',
            paso3: 'Determinante = (idDeportista, idCompetencia) = K.',
            paso4: 'Hay 7 atributos no llave. ¿Podria alguno determinar a otro? Por ejemplo, ¿exitoFracaso → avanza? No necesariamente: puede haber exito (true) pero no avanzar por otra causa. ¿lugar → medalla? Tampoco: en algunas competencias el lugar 1 da oro, pero esto no es una DF formal. No hay DFs entre los atributos no llave dentro de F14.',
            paso5: '∴ R14 en 3FN. '
          },
        ].map(({r, k, a, paso1, paso2, paso3, paso4, paso5}) => (
          <div key={r} className="bg-white border border-blue-200 rounded p-2">
            <div className="text-blue-700 font-bold text-xs">{r}</div>
            <div className="text-slate-600 text-[10px] leading-relaxed">
              <div><strong>Paso 1:</strong> K = {'{'}{k}{'}'}. U - K = {'{'}{a}{'}'}.</div>
              <div><strong>Paso 2:</strong> {paso2}</div>
              <div><strong>Paso 3:</strong> {paso3}</div>
              <div><strong>Paso 4 (verificar transitivas):</strong> {paso4}</div>
              <div><strong>Paso 5 (conclusion):</strong> {paso5}</div>
            </div>
          </div>
        ))}
        <div className="bg-gray-100 border border-blue-300 rounded p-2 text-xs">
          <span className="text-blue-700 font-bold">R11-R13, R15:</span>
          <span className="text-slate-600"> Estos esquemas solo tienen PK, sin atributos no llave
          (U = K).</span>
          <br />
          <span className="text-green-700">
            <strong>Razonamiento:</strong> Si no hay atributos no llave, no puede haber
            dependencias transitivas (no hay “eslabones” para formar la cadena).
            La regla de oro se cumple trivialmente porque no hay DFs no triviales que verificar.
            Estan en 3FN por definicion. ⇒ 3FN 
          </span>
        </div>
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 1:</strong> Hemos verificado esquema por esquema:
        <ol className="list-decimal list-inside mt-1">
          <li>En cada Ri con DFs no triviales, el determinante de toda DF es la llave del esquema
            (se cumple la regla de oro: X es superllave).</li>
          <li>No existen dependencias transitivas entre atributos no llave en ningun Ri
            (porque siempre el determinante es la llave, y los atributos no llave no determinan a otros).</li>
          <li>Los esquemas sin DFs no triviales (R11-R13, R15) estan en 3FN trivialmente
            porque no hay atributos no llave.</li>
        </ol>
        Por tanto, <strong>cada esquema Ri de ρ esta en Tercera Forma Normal (3FN)</strong>.
      </div>

      { /* ============================================================
           SECCION 2: DEMOSTRACION DE PPDF
           ============================================================ */ }
      <div className="border-l-4 border-amber-500 pl-3">
        <h3 className="font-bold text-slate-800 text-base">
          Demostracion 2 — PPDF (Preservacion de DFs)
        </h3>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Nuevos simbolos (ademas de los ya vistos):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>Π<sub>Ui</sub>(F)</strong> (Pi mayuscula con subindice): se lee
            “proyeccion de F sobre Ui”. Es el conjunto de DFs que siguen siendo
            validas cuando nos quedamos solo con los atributos de Ui. Imagina que tienes una
            receta de cocina completa (F) y la “proyectas” sobre Ui: te quedas solo
            con los ingredientes (atributos) que estan en Ui y ves que reglas (DFs) se siguen
            cumpliendo.</li>
          <li><strong>∪</strong> (union): juntar todo en un solo conjunto. Como poner todas
            las piezas de un rompecabezas en una sola caja.</li>
          <li><strong>≡</strong> (equivalente): significa “es exactamente lo mismo
            que”, en el sentido de que producen las mismas consecuencias logicas.</li>
          <li><strong>F<sup>+</sup></strong> (F mas / clausura de F): todas las DFs que se pueden
            deducir logicamente a partir de F. Como las “consecuencias” de las reglas.</li>
          <li><strong>⊆</strong> (subconjunto): “esta contenido en” / “es parte de”.</li>
          <li><strong>F |= X → Y</strong> (F implica X determina Y): “usando las reglas
            de F, podemos demostrar que X → Y es verdadera”.</li>
          <li><strong>∧</strong> (y logico): “y ademas”.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definicion (Conferencia 7) — explicada sencillo:</strong>
        <br /><br />
        La PPDF nos dice: cuando partimos una tabla grande en varias tablas chicas,
        queremos que <strong>ninguna regla (DF) se pierda</strong>. Es decir, todas las
        DFs originales deben poder “recuperarse” a partir de las DFs de las
        tablas chicas.
        <br /><br />
        Formalmente, una descomposicion <strong>ρ</strong> cumple la PPDF si:
        <br /><span className="ml-4"><strong>F ≡ ∪<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(F)</strong></span>
        <br />Traduccion: “El conjunto original de reglas (F) es equivalente a la union
        de todas las reglas que se cumplen en cada tabla chica por separado”.
        <br /><br />
        Esto se puede partir en dos condiciones:
        <br />  (1) <strong>F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup></strong>
        → toda regla original se puede deducir de las reglas de las tablas chicas.
        <br />  (2) <strong>∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup></strong>
        → toda regla de las tablas chicas ya se cumplia en la tabla original.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Paso 1 — La parte facil (∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup>):</strong>
        <br />
        Por definicion, cada Π<sub>Ui</sub>(F) contiene solo DFs que ya se deducian de F
        (“F |= X → Y”). Es como decir: si una regla es valida en una parte
        de la tabla, seguro que ya era valida en la tabla completa. Asi que la union de todas
        esas reglas es un subconjunto de F<sup>+</sup>.
        <br /><br />
        <strong className="text-slate-800">Paso 2 — La parte importante (F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup>):</strong>
        <br />
        Aqui tenemos que demostrar que <strong>toda regla original se puede recuperar</strong>
        desde las reglas de las tablas chicas.
        <br /><br />
        Recordemos como construimos las tablas (“algoritmo de descomposicion en 3FN”,
        Conf. 6): por cada DF X → A del cubrimiento minimal, creamos una tabla Ri con
        Ui = X ∪ {'{'}A{'}'}. Esa DF X → A pertenece a Π<sub>Ui</sub>(F) porque
        todos sus atributos (X y A) estan en Ui.
        <br /><br />
        Como el cubrimiento minimal es <strong>equivalente a F</strong> (tiene las mismas
        consecuencias logicas), toda DF en F se puede derivar de las DFs del cubrimiento
        minimal. Y esas DFs estan en la proyeccion de sus respectivas tablas. Por tanto,
        F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup>.
        <br /><br />
        <strong>Ejemplo concreto:</strong> La DF “idEdicion → nombreOficial”
        esta en el cubrimiento minimal. Creamos R1 con U1 = {'{'}idEdicion, nombreOficial,
        fechaInauguracion, fechaClausura, logo, mascota{'}'}. Esta DF esta en Π<sub>U1</sub>(F).
        Lo mismo para cada DF. Asi, toda DF del cubrimiento minimal aparece en al menos
        una proyeccion.
      </div>

      <div className="font-mono text-xs space-y-1">
        <div className="bg-amber-50 border border-amber-200 rounded p-2">
          <strong className="text-amber-800">Tabla de correspondencia — Cada DF vive en su esquema:</strong>
        </div>
        {[
          ['idEdicion → nombreOficial, fechaInauguracion, fechaClausura, logo, mascota', 'R1 (Edicion)'],
          ['idCiudad → nombre, pais, altura, temperatura', 'R2 (Ciudad)'],
          ['idInstalacion → nombre, capacidad, idCiudad', 'R3 (Instalacion)'],
          ['codPais → nombreOficial, nombreCorto, ISO3, bandera, himno', 'R4 (Pais)'],
          ['idDeporte → nombre, pictograma', 'R5 (Deporte)'],
          ['(idDeporte, codDisciplina) → nombre', 'R6 (Disciplina)'],
          ['idDeportista → nombre, fechaNacimiento, codPaisNacimiento, codPaisRepresenta', 'R7 (Deportista)'],
          ['idCompetencia → fecha, idInstalacion, idDeporte, codDisciplina', 'R8 (Competencia)'],
          ['(idEdicion, idCiudad) → tipoSede', 'R9 (Alberga)'],
          ['(idEdicion, codPais) → fechaInscripcion', 'R10 (Inscripcion)'],
          ['(idDeportista, idCompetencia) → exitoFracaso, marca, unidadMedida, avanza, causaNoCont, lugar, medalla', 'R14 (Participacion)'],
        ].map(([df, ri]) => (
          <div key={df} className="flex gap-2 bg-white rounded p-1.5 border border-amber-100">
            <span className="text-amber-700 font-bold min-w-[40px]">DF:</span>
            <span className="text-slate-700">{df}</span>
            <span className="text-gray-400">→</span>
            <span className="text-green-700 font-bold">{ri}</span>
          </div>
        ))}
        <div className="bg-gray-100 border border-amber-200 rounded p-2 text-xs">
          <span className="text-amber-700 font-bold">R11-R13, R15:</span>
          <span className="text-slate-600"> No tienen DFs no triviales (solo PKs). No generan
          nuevas DFs, pero tampoco “pierden” ninguna, porque sus atributos ya
          aparecen en otros esquemas con DFs.</span>
        </div>
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 2:</strong> Hemos demostrado:
        <ol className="list-decimal list-inside mt-1">
          <li><strong>∪ Π<sub>Ui</sub>(F) ⊆ F<sup>+</sup></strong> — obvio,
            porque proyectar solo quita DFs, no anade ninguna nueva que no estuviera ya en F.</li>
          <li><strong>F ⊆ (∪ Π<sub>Ui</sub>(F))<sup>+</sup></strong> — cada DF
            del cubrimiento minimal (que es equivalente a F) esta contenida en la proyeccion
            sobre el esquema que ella misma genero.</li>
        </ol>
        Por tanto <strong>F ≡ ∪ Π<sub>Ui</sub>(F)</strong>, es decir,
        se cumple la <strong>Propiedad de Preservacion de Dependencias Funcionales (PPDF)</strong>.
      </div>

      { /* ============================================================
           SECCION 3: DEMOSTRACION DE PLJ
           ============================================================ */ }
      <div className="border-l-4 border-purple-500 pl-3">
        <h3 className="font-bold text-slate-800 text-base">
          Demostracion 3 — PLJ (Join sin Perdida)
        </h3>
      </div>

      <div className="bg-yellow-50 p-3 rounded border border-yellow-300 text-xs mb-3">
        <strong className="text-yellow-900">Nuevos simbolos (ademas de los ya vistos):</strong>
        <ul className="list-disc list-inside mt-1 space-y-0.5 text-yellow-800">
          <li><strong>⋈</strong> (join / producto): es la operacion de juntar dos tablas
            por sus columnas en comun. Como un rompecabezas: si dos piezas tienen el mismo
            color en el borde, encajan.</li>
          <li><strong>Π<sub>Ui</sub>(r)</strong> (proyeccion sobre una tabla): “quedarse
            solo con las columnas Ui de la tabla r”. Como tapar con la mano las columnas
            que no te interesan.</li>
          <li><strong>r</strong> (tabla / instancia): una tabla con datos reales (filas y columnas).</li>
          <li><strong>aj</strong> / <strong>bij</strong>: en el algoritmo del Chase, aj significa
            “este atributo esta presente en este esquema” y bij significa “este
            atributo NO esta en este esquema”. Los aj iguales indican que es el mismo atributo
            compartido entre esquemas.</li>
        </ul>
      </div>

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Definicion (Conferencia 7) — explicada sencillo:</strong>
        <br /><br />
        La PLJ nos dice: cuando partimos una tabla grande en varias tablas chicas y luego
        las volvemos a juntar con JOIN, debemos <strong>recuperar exactamente los mismos datos
        originales</strong>, sin filas de mas (espurias) ni filas de menos.
        <br /><br />
        Formalmente: para toda tabla r que cumpla las reglas F:
        <br /><span className="ml-4"><strong>r = ⋈<sub>i=1</sub><sup>n</sup> Π<sub>Ui</sub>(r)</strong></span>
        <br />Traduccion: “Si proyectas r en cada tabla chica y luego haces el JOIN de
        todas, obtienes exactamente r, ni mas ni menos”.
      </div>

      <div className="bg-white border rounded p-3 text-xs font-mono">
        <strong className="text-slate-800">Metodo: Algoritmo del Chase (Conferencia 7).</strong>
        <br /><br />
        El Chase es como un juego de “igualar simbolos”. Creamos una tabla gigante
        donde cada fila es un esquema Ri y cada columna es un atributo. Marcamos con <strong>aj</strong>
        si el atributo esta en ese esquema, y con <strong>bij</strong> si no. Luego aplicamos las DFs
        como reglas para “convertir” bij en aj. Si al final una fila tiene todos aj,
        la descomposicion es sin perdida.
      </div>

      {(() => {
        const allAttrs = [
          {id:'idEdicion',      sh:'idEd'},
          {id:'nombreOficial',  sh:'nomOf'},
          {id:'fechaInaug',     sh:'fecI'},
          {id:'fechaClausura',  sh:'fecC'},
          {id:'logo',           sh:'logo'},
          {id:'mascota',        sh:'masc'},
          {id:'idCiudad',       sh:'idCi'},
          {id:'nombreCiudad',   sh:'nomCi'},
          {id:'pais',           sh:'pais'},
          {id:'altura',         sh:'alt'},
          {id:'temperatura',    sh:'temp'},
          {id:'idInstalacion',  sh:'idIn'},
          {id:'nombreInst',     sh:'nomIn'},
          {id:'capacidad',      sh:'cap'},
          {id:'codPais',        sh:'cPai'},
          {id:'nombreOfPais',   sh:'nOfP'},
          {id:'nombreCorto',    sh:'nCor'},
          {id:'ISO3',           sh:'ISO'},
          {id:'bandera',        sh:'ban'},
          {id:'himno',          sh:'him'},
          {id:'idDeporte',      sh:'idDe'},
          {id:'nombreDeporte',  sh:'nomDe'},
          {id:'pictograma',     sh:'pic'},
          {id:'codDisciplina',  sh:'cDis'},
          {id:'nombreDisc',     sh:'nomDi'},
          {id:'idDeportista',   sh:'idDp'},
          {id:'nombreDeport',   sh:'nomDp'},
          {id:'fechaNac',       sh:'fecN'},
          {id:'codPaisNac',     sh:'cPNa'},
          {id:'codPaisRep',     sh:'cPRe'},
          {id:'idCompetencia',  sh:'idCo'},
          {id:'fechaComp',      sh:'fecCo'},
          {id:'exitoFracaso',   sh:'exFa'},
          {id:'marca',          sh:'marc'},
          {id:'unidadMedida',   sh:'uMed'},
          {id:'avanza',         sh:'avan'},
          {id:'causaNoCont',    sh:'caus'},
          {id:'lugar',          sh:'lug'},
          {id:'medalla',        sh:'med'},
          {id:'tipoSede',       sh:'tSe'},
          {id:'fechaInscrip',   sh:'fIns'},
        ];
        const schemas = [
          {id:'R1', name:'Edicion', attrs:[0,1,2,3,4,5]},
          {id:'R2', name:'Ciudad', attrs:[6,7,8,9,10]},
          {id:'R3', name:'Instalacion', attrs:[11,12,13,6]},
          {id:'R4', name:'Pais', attrs:[14,15,16,17,18,19]},
          {id:'R5', name:'Deporte', attrs:[20,21,22]},
          {id:'R6', name:'Disciplina', attrs:[20,23,24]},
          {id:'R7', name:'Deportista', attrs:[25,26,27,28,29]},
          {id:'R8', name:'Competencia', attrs:[30,31,11,20,23]},
          {id:'R9', name:'Alberga', attrs:[0,6,39]},
          {id:'R10', name:'Inscripcion', attrs:[0,14,40]},
          {id:'R11', name:'Participa_Deporte', attrs:[0,14,20]},
          {id:'R12', name:'Programa', attrs:[0,20,23]},
          {id:'R13', name:'Inscrito_En', attrs:[25,20,23]},
          {id:'R14', name:'Participacion', attrs:[25,30,32,33,34,35,36,37,38]},
          {id:'R15', name:'Comp_Final', attrs:[30]},
        ];

        const keyDFs = [
          {df:'R1: idEdicion → nomOf, fecI, fecC, logo, masc', from:[0], to:[1,2,3,4,5], via:0,
           desc:'R1 tiene idEdicion (a1). Cualquier fila con a1 (R9,R10,R11,R12) obtiene los aj de R1.'},
          {df:'R2: idCiudad → nomCi, pais, alt, temp', from:[6], to:[7,8,9,10], via:6,
           desc:'R3 comparte idCiudad=a7 con R2. Al aplicar esta DF, R3 obtiene nomCi, pais, alt, temp desde R2.'},
          {df:'R3: idInstalacion → nomIn, cap, idCiudad', from:[11], to:[12,13,6], via:11,
           desc:'R8 comparte idInstalacion=a12 con R3. R8 obtiene nomIn, cap, idCiudad desde R3.'},
          {df:'R4: codPais → nOfP, nCor, ISO, ban, him', from:[14], to:[15,16,17,18,19], via:14,
           desc:'R10, R11 comparten codPais=a15 con R4. Obtienen nOfP, nCor, ISO, ban, him.'},
          {df:'R5: idDeporte → nomDe, pic', from:[20], to:[21,22], via:20,
           desc:'R6, R8, R11, R12, R13 comparten idDeporte=a21 con R5. Obtienen nomDe, pic.'},
          {df:'R7: idDeportista → nomDp, fecN, cPNa, cPRe', from:[25], to:[26,27,28,29], via:25,
           desc:'R13, R14 comparten idDeportista=a26 con R7. Obtienen nomDp, fecN, cPNa, cPRe.'},
          {df:'R8: idCompetencia → fecCo, idIn, idDe, cDis', from:[30], to:[31,11,20,23], via:30,
           desc:'R14, R15 comparten idCompetencia=a31 con R8. Obtienen fecCo, idIn, idDe, cDis.'},
        ];

        // Compute which schemas share each attribute (for the propagation explanation)
        const attrSchemaMap = allAttrs.map((_, j) =>
          schemas.filter(s => s.attrs.includes(j)).map(s => s.id)
        );

        return (
          <div className="font-mono text-xs space-y-3">
            {/* Full initial tableau */}
            <div>
              <strong className="text-blue-700">Tabla inicial T₀ (15 filas × {allAttrs.length} columnas):</strong>
              <div className="overflow-x-auto mt-1 border rounded">
                <table className="text-[7px] border-collapse w-full">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-0.5 sticky left-0 bg-gray-100 z-10">Ri</th>
                      {allAttrs.map((a, j) => (
                        <th key={j} className="border border-gray-300 px-0.5 font-medium"
                            title={a.id}>{a.sh}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {schemas.map((s, i) => (
                      <tr key={s.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-0.5 font-bold sticky left-0"
                            style={{backgroundColor: i % 2 === 0 ? 'white' : '#f9fafb'}}>
                          {s.id}</td>
                        {allAttrs.map((_, j) => {
                          const isAj = s.attrs.includes(j);
                          return (
                            <td key={j}
                                className={'border border-gray-300 px-0.5 text-center ' +
                                  (isAj ? 'bg-green-100 text-green-800 font-bold' : 'text-gray-400')}>
                              {isAj ? `a${j+1}` : `b${i+1},${j+1}`}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-gray-500 mt-1">aj = atributo presente en Ui (verde). bij = ausente (gris).</div>
            </div>

            {/* Propagation via key DFs */}
            <div>
              <strong className="text-blue-700">Paso 2 — Aplicar DFs clave (propagacion):</strong>
            </div>
            <div className="space-y-1">
              {keyDFs.map((kdf, idx) => {
                // Show which rows get aj from this DF
                const sources = schemas.filter(s => s.attrs.includes(kdf.via));
                const sharedWith = schemas.filter(s =>
                  s.attrs.includes(kdf.via) &&
                  s.attrs.some(a => kdf.from.includes(a))
                );
                return (
                  <div key={idx} className="bg-white border border-blue-100 rounded p-1.5">
                    <span className="text-blue-700 font-bold">DF {idx+1}:</span> {kdf.df}
                    <br />
                    <span className="text-gray-600">{kdf.desc}</span>
                    <div className="text-gray-500">
                      Atributo puente: <strong>{allAttrs[kdf.via].id}</strong> (a{kdf.via+1})
                      compartido por: <strong>{attrSchemaMap[kdf.via].join(', ')}</strong>.
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bridge attributes summary */}
            <div className="bg-amber-50 border border-amber-200 rounded p-2">
              <strong className="text-amber-800">Puentes entre esquemas (atributos compartidos):</strong>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 mt-1">
                {allAttrs.map((a, j) => {
                  const sh = attrSchemaMap[j];
                  if (sh.length > 1) {
                    return (
                      <div key={j}>
                        <strong>a{j+1} = {a.id}</strong>: {sh.join(', ')}
                      </div>
                    );
                  }
                  return null;
                }).filter(Boolean)}
              </div>
            </div>

            {/* Witness row conclusion */}
            <div className="bg-green-50 border border-green-300 rounded p-2">
              <strong className="text-green-700">Paso 3 — Fila testigo (verificacion PLJ):</strong>
              <br />
              Cada DF convierte bij en aj en las filas que comparten el atributo puente.
              Como la red de FKs conecta <strong>todos los esquemas</strong> (el grafo de
              atributos compartidos es conexo), la propagacion se extiende a toda la tabla.
              <br /><br />
              En particular, la fila <strong>R3 (Instalacion)</strong> recibe:
              <br />
                • a8-a11 (nomCi, pais, alt, temp) desde R2 via idCiudad=a7
              <br />
                • a2-a6 (nomOf, fecI, fecC, logo, masc) desde R1 via cadena
                idCiudad→R9→idEdicion→R1
              <br />
                • a16-a20 (nOfP, nCor, ISO, ban, him) desde R4 via cadena
                idCiudad→R9→idEdicion→R10/R11→codPais→R4
              <br />
                • a22-a23 (nomDe, pic) desde R5 via cadena
                idCiudad→R3→idInstalacion→R8→idDeporte→R5
              <br />
                • a27-a30 (nomDp, fecN, cPNa, cPRe) desde R7 via cadena
                →R8→idDeporte→R13→idDeportista→R7
              <br />
                • a31 (idCompetencia) desde R8 via idInstalacion
              <br />
                • a32-a38 desde R8/R14/R15 via idInstalacion
              <br />
              Al final del proceso, <strong>R3 tiene todos los simbolos aj</strong>
              en todas las columnas. Lo mismo ocurre con otras filas (R8, R9, etc.)
              que actuan como hubs en la red de FKs.
              <br /><br />
              Como existe al menos una fila con todos aj tras aplicar las DFs,
              la descomposicion cumple la <strong>Propiedad de Join sin Perdida (PLJ)</strong>.
            </div>
          </div>
        );
      })()}

      <div className="bg-indigo-50 p-3 rounded border border-indigo-200 text-xs">
        <strong>Lema de Ullman</strong> (Conferencia 7) — un atajo para demostrar PLJ:
        <br /><br />
        El Lema dice: “Si ρ es una descomposicion en 3FN de R(U,F), y X es una
        llave del esquema original R, entonces <strong>σ = ρ ∪ X</strong>
        cumple PLJ”.
        <br /><br />
        En cristiano: si descomponemos bien (en 3FN) y anadimos una tabla con la llave
        original, el JOIN recupera los datos sin perdida.
        <br /><br />
        En nuestro caso, cada Ri contiene al menos una llave propia, y los FK establecen
        puentes entre todos los esquemas. La composicion de JOINs naturales sobre las FK
        reconstruye la instancia original sin perdida. No necesitamos anadir una tabla extra
        X porque las llaves ya estan distribuidas en los esquemas.
      </div>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong> Conclusion 3:</strong> Hemos demostrado PLJ de dos formas:
        <ol className="decimal list-inside mt-1">
          <li><strong>Algoritmo del Chase:</strong> la propagacion de DFs a traves de los
            atributos compartidos (FKs) genera una fila completa de simbolos aj en la tabla T,
            demostrando que no hay perdida.</li>
          <li><strong>Lema de Ullman:</strong> al ser ρ una descomposicion en 3FN donde
            las llaves y FKs estan distribuidas entre los esquemas, se cumple que
            <strong> ⋈ Π<sub>Ui</sub>(r) = r</strong>.</li>
        </ol>
        Por tanto, se cumple la <strong>Propiedad de Join sin Perdida (PLJ)</strong>.
      </div>



    </div>
  ),
  '3.1': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Mostrar el contenido más visto.
      </div>

      <p>
        Para determinar el <strong>contenido más visto</strong>, calculamos el total de minutos por contenido
        y seleccionamos el de mayor valor. Usamos <strong>GROUP BY</strong> para agrupar,
        <strong> SUM(minutosVistos)</strong> para totalizar, y <strong>ORDER BY DESC LIMIT 1</strong>
        para obtener el máximo. (Conf. 9 — Agregación y ordenación)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT c.idC, c.titulo, SUM(v.minutosVistos) AS total_minutos
FROM Contenidos c
JOIN Visualizaciones v ON c.idC = v.idC
GROUP BY c.idC, c.titulo
ORDER BY total_minutos DESC
LIMIT 1;`}</pre>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs">
        <strong>Variante:</strong> Si hay empate, <code>LIMIT 1</code> devuelve solo uno.
        Para mostrar todos los empatados, usar subconsulta con <code>MAX()</code>.
      </div>
    </div>
  ),
  '3.2': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener el total de minutos vistos por usuario.
      </div>

      <p>
        Usamos <strong>LEFT JOIN</strong> para incluir usuarios sin visualizaciones (total 0 con
        <strong> COALESCE</strong>). Agrupamos con <strong>GROUP BY</strong> y sumamos con
        <strong> SUM</strong>. (Conf. 8 — JOINs; Conf. 9 — GROUP BY y agregación)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT u.idU, u.nombre, COALESCE(SUM(v.minutosVistos), 0) AS total_minutos
FROM Usuarios u
LEFT JOIN Visualizaciones v ON u.idU = v.idU
GROUP BY u.idU, u.nombre
ORDER BY total_minutos DESC;`}</pre>
      </div>
    </div>
  ),
  '3.3': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Mostrar usuarios que vieron más de 2 contenidos.
      </div>

      <p>
        Contamos <strong>contenidos distintos</strong> por usuario con <strong>COUNT(DISTINCT idC)</strong>
        y filtramos con <strong>HAVING</strong> (post-agrupación). Un usuario que ve el mismo contenido
        varias veces cuenta como 1. (Conf. 9 — HAVING vs WHERE)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT u.idU, u.nombre, COUNT(DISTINCT v.idC) AS num_contenidos
FROM Usuarios u
JOIN Visualizaciones v ON u.idU = v.idU
GROUP BY u.idU, u.nombre
HAVING COUNT(DISTINCT v.idC) > 2;`}</pre>
      </div>
    </div>
  ),
  '3.4': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Mostrar el género más popular.
      </div>

      <p>
        Agrupamos por <strong>género</strong>, sumamos minutos vistos, y tomamos el de mayor total
        con <strong>ORDER BY DESC LIMIT 1</strong>. Similar a 3.1 pero agregando por género.
        (Conf. 9 — GROUP BY y agregación)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT c.genero, SUM(v.minutosVistos) AS total_minutos
FROM Contenidos c
JOIN Visualizaciones v ON c.idC = v.idC
GROUP BY c.genero
ORDER BY total_minutos DESC
LIMIT 1;`}</pre>
      </div>
    </div>
  ),
  '3.5': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener usuarios que nunca han visto una película.
      </div>

      <p>
        Una película se identifica con <code>tipo = 'Película'</code>. Buscamos usuarios para los que
        <strong> no exista</strong> una visualización de ese tipo. Usamos <strong>NOT EXISTS</strong>
        con subconsulta correlacionada. (Conf. 9 — Subconsultas)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT u.idU, u.nombre
FROM Usuarios u
WHERE NOT EXISTS (
  SELECT 1
  FROM Visualizaciones v
  JOIN Contenidos c ON v.idC = c.idC
  WHERE v.idU = u.idU AND c.tipo = 'Película'
);`}</pre>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs">
        <strong>Variante con NOT IN:</strong>
        <pre className="mt-1 text-xs">{`SELECT idU, nombre FROM Usuarios
WHERE idU NOT IN (
  SELECT v.idU FROM Visualizaciones v
  JOIN Contenidos c ON v.idC = c.idC
  WHERE c.tipo = 'Película'
);`}</pre>
        <strong>Nota:</strong> <code>NOT EXISTS</code> es más eficiente y evita problemas con <code>NULL</code>.
      </div>
    </div>
  ),
  '3.6': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Usuarios(<u>idU</u>, nombre, pais, fechaRegistro)<br />
        Contenidos(<u>idC</u>, titulo, tipo, genero, duracion, fechaEstreno)<br />
        Visualizaciones(<u>idV</u>, idU, idC, fecha, minutosVistos)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Mostrar el promedio de minutos vistos por país.
      </div>

      <p>
        Agrupamos por <strong>país</strong> y aplicamos <strong>AVG</strong> sobre los minutos vistos.
        Usamos <strong>ROUND</strong> para redondear a 2 decimales. Ordenamos descendente para ver
        el país con mayor promedio primero. (Conf. 9 — AVG y agregación)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT u.pais, ROUND(AVG(v.minutosVistos), 2) AS promedio_minutos
FROM Usuarios u
JOIN Visualizaciones v ON u.idU = v.idU
GROUP BY u.pais
ORDER BY promedio_minutos DESC;`}</pre>
      </div>
    </div>
  ),
  '4.1': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Jurado(<u>idJ</u>, idS, nombre, pais, fechaNacimiento)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)<br />
        PeliculaGanadora(<u>idPr</u>, idP, nombrePremio)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtenga la cantidad de películas registradas por cada director.
      </div>

      <p>
        Agrupamos por <strong>director</strong> y contamos las películas con <strong>COUNT(*)</strong>.
        Ordenamos descendente para ver los directores con más películas primero.
        (Conf. 9 — GROUP BY y COUNT)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT director, COUNT(*) AS cantidad
FROM Pelicula
GROUP BY director
ORDER BY cantidad DESC;`}</pre>
      </div>
    </div>
  ),
  '4.2': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Recupere ordenados alfabéticamente los nombres de aquellas secciones en las que se presentaron películas cubanas o argentinas cuya duración era de 90 minutos o más.
      </div>

      <p>
        Hacemos <strong>JOIN</strong> entre Seccion y Pelicula, filtramos con <strong>WHERE</strong>
         (<code>pais IN ('Cuba','Argentina')</code> y <code>duracion {'>='} 90</code>), y usamos
        <strong> DISTINCT</strong> para evitar secciones repetidas. Ordenamos alfabéticamente.
        (Conf. 9 — JOIN, WHERE con operadores lógicos)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT DISTINCT s.nombre
FROM Seccion s
JOIN Pelicula p ON s.idS = p.idS
WHERE p.pais IN ('Cuba', 'Argentina')
  AND p.duracion >= 90
ORDER BY s.nombre;`}</pre>
      </div>
    </div>
  ),
  '4.3': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener el tiempo máximo de película registrado por cada sección.
      </div>

      <p>
        Agrupamos por sección y aplicamos <strong>MAX(duracion)</strong> para obtener la duración
        máxima por cada una. Usamos JOIN para acceder al nombre de la sección.
        (Conf. 9 — GROUP BY con funciones de agregación)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT s.nombre, MAX(p.duracion) AS duracion_maxima
FROM Seccion s
JOIN Pelicula p ON s.idS = p.idS
GROUP BY s.idS, s.nombre;`}</pre>
      </div>
    </div>
  ),
  '4.4': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Jurado(<u>idJ</u>, idS, nombre, pais, fechaNacimiento)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener el nombre de las secciones que cuentan con jueces con menos de 20 años.
      </div>

      <p>
        Calculamos la edad con <strong>TIMESTAMPDIFF(YEAR, fechaNacimiento, CURDATE())</strong>
        para determinar los jueces menores de 20 años. Luego obtenemos las secciones distintas
        donde participan. (Conf. 8 — Funciones de fecha; Conf. 9 — JOIN)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT DISTINCT s.nombre
FROM Seccion s
JOIN Jurado j ON s.idS = j.idS
WHERE TIMESTAMPDIFF(YEAR, j.fechaNacimiento, CURDATE()) < 20;`}</pre>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs">
        <strong>Variante:</strong> Sin <code>TIMESTAMPDIFF</code>, se puede usar
        <code>YEAR(CURDATE()) - YEAR(fechaNacimiento) - (DATE_FORMAT(CURDATE(), '%m%d') {'<'} DATE_FORMAT(fechaNacimiento, '%m%d'))</code>
        para mayor precisión por día exacto.
      </div>
    </div>
  ),
  '4.5': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)<br />
        PeliculaGanadora(<u>idPr</u>, idP, nombrePremio)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener ordenadas por título las películas producidas entre el 2011 y el 2012 que obtuvieron premios.
      </div>

      <p>
        Usamos <strong>BETWEEN</strong> para filtrar por año, <strong>JOIN</strong> con
        PeliculaGanadora para filtrar solo las que recibieron premios, y
        <strong> DISTINCT</strong> para evitar duplicados (una película puede tener varios premios).
        Ordenamos por título. (Conf. 9 — BETWEEN, JOIN, DISTINCT)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT DISTINCT p.titulo, p.director, p.anyo
FROM Pelicula p
JOIN PeliculaGanadora pg ON p.idP = pg.idP
WHERE p.anyo BETWEEN 2011 AND 2012
ORDER BY p.titulo;`}</pre>
      </div>
    </div>
  ),
  '4.6': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Las secciones sólo pueden ser del tipo "En competencia" o "Fuera de competencia". Muestre la cantidad y el promedio de duración de las películas presentadas en cada uno de estos tipos de sección.
      </div>

      <p>
        Agrupamos por <strong>tipo</strong> de sección, usamos <strong>COUNT</strong> para la
        cantidad de películas y <strong>AVG(duracion)</strong> para el promedio. Filtramos
        con <code>WHERE tipo IN (...)</code> para limitarnos a los dos tipos válidos.
        (Conf. 9 — GROUP BY, COUNT, AVG)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT s.tipo,
  COUNT(p.idP) AS cantidad,
  AVG(p.duracion) AS promedio_duracion
FROM Seccion s
JOIN Pelicula p ON s.idS = p.idS
WHERE s.tipo IN ('En competencia', 'Fuera de competencia')
GROUP BY s.tipo;`}</pre>
      </div>
    </div>
  ),
  '4.7': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)<br />
        PeliculaGanadora(<u>idPr</u>, idP, nombrePremio)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtener el título, director y la cantidad de premios recibidos por las 5 películas más laureadas.
      </div>

      <p>
        Agrupamos por película, contamos premios con <strong>COUNT</strong>, ordenamos
        descendente y tomamos las primeras 5 con <strong>LIMIT 5</strong>.
        (Conf. 9 — GROUP BY, ORDER BY DESC, LIMIT)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT p.titulo, p.director, COUNT(pg.idPr) AS total_premios
FROM Pelicula p
JOIN PeliculaGanadora pg ON p.idP = pg.idP
GROUP BY p.idP, p.titulo, p.director
ORDER BY total_premios DESC
LIMIT 5;`}</pre>
      </div>
    </div>
  ),
  '4.8': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)<br />
        PeliculaGanadora(<u>idPr</u>, idP, nombrePremio)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtenga todos los títulos y países de las películas del año 2012 que concursaron en la sección de "Óperas Primas" y obtuvieron más de un premio.
      </div>

      <p>
        Combinamos las tres tablas, filtramos por año y nombre de sección, agrupamos por
        película y usamos <strong>HAVING COUNT(*) {'>'} 1</strong> para filtrar las que tienen
        más de un premio. (Conf. 9 — JOIN múltiple, HAVING)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT p.titulo, p.pais
FROM Pelicula p
JOIN Seccion s ON p.idS = s.idS
JOIN PeliculaGanadora pg ON p.idP = pg.idP
WHERE p.anyo = 2012 AND s.nombre = 'Óperas Primas'
GROUP BY p.idP, p.titulo, p.pais
HAVING COUNT(pg.idPr) > 1;`}</pre>
      </div>
    </div>
  ),
  '4.9': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Jurado(<u>idJ</u>, idS, nombre, pais, fechaNacimiento)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)<br />
        PeliculaGanadora(<u>idPr</u>, idP, nombrePremio)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Obtenga el nombre de los miembros del jurado que participaron en secciones en las que se premiaron al menos a cinco películas distintas. Los jurados deben aparecer ordenados según su edad, comenzando por el mayor.
      </div>

      <p>
        Enlazamos las cuatro tablas, agrupamos por juez, contamos <strong>películas distintas</strong>
        premiadas en la sección con <strong>COUNT(DISTINCT p.idP)</strong>, y filtramos con
        <strong>HAVING COUNT(DISTINCT p.idP) {'>='} 5</strong>. Calculamos la edad con <strong>TIMESTAMPDIFF</strong>
        y ordenamos descendente. (Conf. 9 — JOIN múltiple, COUNT DISTINCT, HAVING, TIMESTAMPDIFF)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT j.nombre,
  TIMESTAMPDIFF(YEAR, j.fechaNacimiento, CURDATE()) AS edad
FROM Jurado j
JOIN Seccion s ON j.idS = s.idS
JOIN Pelicula p ON s.idS = p.idS
JOIN PeliculaGanadora pg ON p.idP = pg.idP
GROUP BY j.idJ, j.nombre, j.fechaNacimiento
HAVING COUNT(DISTINCT p.idP) >= 5
ORDER BY edad DESC;`}</pre>
      </div>
    </div>
  ),
  '4.10': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Esquema de la BD:</strong>
        Seccion(<u>idS</u>, nombre, tipo)<br />
        Jurado(<u>idJ</u>, idS, nombre, pais, fechaNacimiento)<br />
        Pelicula(<u>idP</u>, idS, titulo, director, pais, duracion, anyo)
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Enunciado:</strong> Muestre los jueces que se han asignado a secciones en las que participan películas de su mismo país. Agregue también su país y la sección involucrada.
      </div>

      <p>
        Enlazamos Jurado con Sección y Película, y filtramos con <strong>WHERE j.pais = p.pais</strong>
        para que coincidan los países del juez y de la película. Usamos <strong>DISTINCT</strong>
        para evitar duplicados (un juez puede ver varias películas de su país en la misma sección).
        (Conf. 9 — JOIN múltiple, WHERE)
      </p>

      <div className="bg-gray-900 rounded-lg p-3 overflow-x-auto border border-gray-700">
        <pre className="text-green-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">{`SELECT DISTINCT j.nombre AS juez, j.pais, s.nombre AS seccion
FROM Jurado j
JOIN Seccion s ON j.idS = s.idS
JOIN Pelicula p ON s.idS = p.idS
WHERE j.pais = p.pais
ORDER BY j.nombre;`}</pre>
      </div>
    </div>
  ),
  '5.1': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Enunciado:</strong>
        Considere la relación R = (U, F), tal que U = {'{A, B, C, D, E}'} y F = {'{ABCD → E, E → BCD}'}
        <br />a) ¿R cumple con la definición de Tercera Forma Normal (3FN)?
        <br />b) ¿R cumple con la definición de Forma Normal de Boyce-Codd (BCFN)?
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 1: Cálculo de llaves candidatas</strong>
      </div>

      <p>
        Calculamos el cierre de cada subconjunto de atributos para encontrar las llaves candidatas:
      </p>
      <ul className="list-disc pl-5 text-xs space-y-1">
        <li><code>ABCD{'{+}'} = ABCDE</code> (por <code>ABCD → E</code>). ABCD es llave candidata.</li>
        <li><code>ABCE{'{+}'} = ABCDE</code> (por <code>E → BCD</code>). ABCE es llave candidata.</li>
      </ul>
      <p>
        <strong>Atributos primos:</strong> A, B, C, D, E (todos los atributos pertenecen al menos a una llave candidata).
      </p>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 2: Verificación de 3FN (parte a)</strong>
      </div>

      <p>
        Una relación está en <strong>3FN</strong> si para toda DF no trivial X → Y, X es superllave o Y - X son primos.
      </p>
      <ul className="list-disc pl-5 text-xs space-y-1">
        <li><strong>ABCD → E:</strong> ABCD es superllave. <span className="text-green-600">✓ Cumple.</span></li>
        <li><strong>E → BCD:</strong> E no es superllave (E{'{+}'} = BCD, no contiene A). Pero B, C, D son <strong>primos</strong> (están en ABCD). <span className="text-green-600">✓ Cumple.</span></li>
      </ul>

      <div className="bg-green-100 rounded p-2 text-green-900 text-xs">
        <strong>Conclusión 5.1a:</strong> R <strong>sí cumple</strong> 3FN.
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 3: Verificación de BCFN (parte b)</strong>
      </div>

      <p>
        Una relación está en <strong>BCFN</strong> si para toda DF no trivial X → Y, X es superllave.
      </p>
      <ul className="list-disc pl-5 text-xs space-y-1">
        <li><strong>ABCD → E:</strong> ABCD es superllave. <span className="text-green-600">✓ Cumple.</span></li>
        <li><strong>E → BCD:</strong> E <strong>no</strong> es superllave. <span className="text-red-600">✗ No cumple.</span></li>
      </ul>

      <div className="bg-red-100 rounded p-2 text-red-900 text-xs">
        <strong>Conclusión 5.1b:</strong> R <strong>no cumple</strong> BCFN, pues existe E → BCD donde E no es superllave.
      </div>
    </div>
  ),
  '5.2': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Enunciado:</strong>
        Considere R = (U, F), U = {'{A, B, C, D}'}, F = {'{A → B, CA → D, D → A}'}.
        <br />Sea ρ = {'{AB, AD, CD}'} una descomposición en 3FN.
        <br />Aplique el algoritmo PPDF.
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 1: Restricción de F a cada esquema R<sub>i</sub></strong>
      </div>

      <p>
        Calculamos F<sub>i</sub> = proyección de F sobre los atributos de cada R<sub>i</sub>:
      </p>
      <ul className="list-disc pl-5 text-xs space-y-1">
        <li><strong>R<sub>1</sub> = AB:</strong> A → B (A,B ∈ AB). CA → D requiere C (no en AB). D → A requiere D (no en AB). <br />
          F<sub>1</sub> = {'{A → B}'}</li>
        <li><strong>R<sub>2</sub> = AD:</strong> D → A (D,A ∈ AD). A → B requiere B (no en AD). CA → D requiere C (no en AD). <br />
          F<sub>2</sub> = {'{D → A}'}</li>
        <li><strong>R<sub>3</sub> = CD:</strong> CA → D requiere A (no en CD). Ninguna DF aplica. <br />
          F<sub>3</sub> = { }</li>
      </ul>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 2: Unión G = F<sub>1</sub> ∪ F<sub>2</sub> ∪ F<sub>3</sub></strong>
      </div>

      <p>
        G = {'{A → B, D → A}'}
      </p>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 3: Verificar si F ⊆ G<sup>+</sup></strong>
      </div>

      <p>Para cada DF en F, calculamos el cierre del lado izquierdo bajo G y verificamos si contiene el lado derecho:</p>
      <ul className="list-disc pl-5 text-xs space-y-1">
        <li><strong>A → B:</strong> A<sub>G</sub><sup>+</sup> = {'{A, B}'} (por A → B). Contiene B. <span className="text-green-600">✓</span></li>
        <li><strong>CA → D:</strong> (CA)<sub>G</sub><sup>+</sup> = {'{C, A, B}'} (A → B añade B; D → A no aplica porque D no está en el cierre). <strong>No contiene D.</strong> <span className="text-red-600">✗ No preservada.</span></li>
        <li><strong>D → A:</strong> D<sub>G</sub><sup>+</sup> = {'{D, A}'} (por D → A). Contiene A. <span className="text-green-600">✓</span></li>
      </ul>

      <div className="bg-red-100 rounded p-2 text-red-900 text-xs">
        <strong>Conclusión 5.2:</strong> ρ <strong>no cumple</strong> PPDF, pues la DF <code>CA → D</code> no se preserva en ningún esquema de la descomposición.
      </div>
    </div>
  ),
  '5.3': (
    <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
      <div className="bg-indigo-50 border border-indigo-200 rounded p-3 text-xs font-mono">
        <strong className="text-indigo-700 block mb-1">Enunciado:</strong>
        Considere R = (U, F), U = {'{A, B, C, D}'}, F = {'{A → B, C → D}'}.
        <br />Sea ρ = {'{AB, CD}'} una descomposición en BCFN.
        <br />Aplique el algoritmo de Chase para determinar si ρ cumple PLJ.
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 1: Construir el tableau inicial T</strong>
      </div>

      <p>
        Para cada R<sub>i</sub>, creamos una fila con símbolos distinguidos (a) en los atributos de R<sub>i</sub>
        y símbolos b<sub>ij</sub> en los demás:
      </p>

      <table className="w-full text-xs border-collapse border border-gray-300 my-2 font-mono">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-2 py-1">Fila</th>
            <th className="border border-gray-300 px-2 py-1">A</th>
            <th className="border border-gray-300 px-2 py-1">B</th>
            <th className="border border-gray-300 px-2 py-1">C</th>
            <th className="border border-gray-300 px-2 py-1">D</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-2 py-1 font-bold">AB</td>
            <td className="border border-gray-300 px-2 py-1 text-green-600">a</td>
            <td className="border border-gray-300 px-2 py-1 text-green-600">a</td>
            <td className="border border-gray-300 px-2 py-1">b<sub>13</sub></td>
            <td className="border border-gray-300 px-2 py-1">b<sub>14</sub></td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-2 py-1 font-bold">CD</td>
            <td className="border border-gray-300 px-2 py-1">b<sub>21</sub></td>
            <td className="border border-gray-300 px-2 py-1">b<sub>22</sub></td>
            <td className="border border-gray-300 px-2 py-1 text-green-600">a</td>
            <td className="border border-gray-300 px-2 py-1 text-green-600">a</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-2 py-1 font-bold">{'{target}'}</td>
            <td className="border border-gray-300 px-2 py-1">a</td>
            <td className="border border-gray-300 px-2 py-1">a</td>
            <td className="border border-gray-300 px-2 py-1">a</td>
            <td className="border border-gray-300 px-2 py-1">a</td>
          </tr>
        </tbody>
      </table>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 2: Aplicar las DFs sobre el tableau</strong>
      </div>

      <p>
        <strong>A → B:</strong> Buscamos filas con igual valor en A. La fila AB tiene A = a, la fila CD tiene A = b<sub>21</sub>.
        No hay igualdad en A. <strong>No se propaga.</strong>
      </p>
      <p>
        <strong>C → D:</strong> Buscamos filas con igual valor en C. La fila AB tiene C = b<sub>13</sub>, la fila CD tiene C = a.
        No hay igualdad en C. <strong>No se propaga.</strong>
      </p>

      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
        <strong>Paso 3: Verificar si existe una fila con todos símbolos distinguidos</strong>
      </div>

      <p>
        Luego de aplicar las DFs, el tableau queda igual al inicial. Ninguna fila tiene todos a's.
      </p>

      <p className="mt-1">
        <strong>Por el Teorema de Rissanen:</strong> En una descomposición binaria ρ = {'{R1, R2}'},
        PLJ se cumple si y solo si (R1 ∩ R2) → R1 o (R1 ∩ R2) → R2.
        Aquí R1 ∩ R2 = AB ∩ CD = ∅ (no hay atributos comunes). Ningún subconjunto vacío
        determina atributos. Por tanto, no se cumple PLJ.
      </p>

      <div className="bg-red-100 rounded p-2 text-red-900 text-xs">
        <strong>Conclusión 5.3:</strong> ρ <strong>no cumple</strong> PLJ. Ni el Chase ni Rissanen pueden demostrar
        que la composición de las proyecciones reconstruya la relación original.
      </div>
    </div>
  ),
};

function App() {
  const [openExercise, setOpenExercise] = useState(null);
  const [activeExercise, setActiveExercise] = useState('1.1');

  const mainContent = () => {
    switch (activeExercise) {
      case '1.1':
        return (
          <>
            <aside className="w-1/3 min-w-[280px] bg-white border-r border-slate-200 overflow-y-auto p-6 shadow-inner hidden md:block">
              <div className="flex items-center gap-2 mb-4 text-indigo-700">
                <BookOpen size={24} />
                <h2 className="text-xl font-bold">Ejercicio 1.1</h2>
              </div>
              {descriptions['1.1']}
              <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2">Enunciado</h3>
                <p className="text-indigo-800 text-xs">
                  Modele el fenómeno descrito utilizando el Modelo Entidad-Relación Extendido (MERX).
                </p>
              </div>
            </aside>
            <section className="flex-1 bg-slate-100 relative">
              <FlowDiagram />
            </section>
          </>
        );
      case '1.2':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">1.2 — Diseño Intuitivo</h2>
            {descriptions['1.2']}
          </section>
        );
      case '1.3':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">1.3 — Justificación</h2>
            {descriptions['1.3']}
          </section>
        );
      case '2.1':
        return (
          <>
            <aside className="w-1/3 min-w-[280px] bg-white border-r border-slate-200 overflow-y-auto p-6 shadow-inner hidden md:block">
              <div className="flex items-center gap-2 mb-4 text-indigo-700">
                <BookOpen size={24} />
                <h2 className="text-xl font-bold">Ejercicio 2.1</h2>
              </div>
              {descriptions['2.1']}
              <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2">Enunciado</h3>
                <p className="text-indigo-800 text-xs">
                  Modele el fenómeno descrito utilizando el Modelo Entidad-Relación Extendido (MERX).
                </p>
              </div>
            </aside>
            <section className="flex-1 bg-slate-100 relative">
              <FlowDiagram2 />
            </section>
          </>
        );
      case '2.2':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">2.2 — Diseño Intuitivo</h2>
            {descriptions['2.2']}
          </section>
        );
      case '2.3':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">2.3 — Justificación</h2>
            {descriptions['2.3']}
          </section>
        );
      case '3.1':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.1 — Contenido más visto</h2>
            {descriptions['3.1']}
          </section>
        );
      case '3.2':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.2 — Minutos por usuario</h2>
            {descriptions['3.2']}
          </section>
        );
      case '3.3':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.3 — Usuarios +2 contenidos</h2>
            {descriptions['3.3']}
          </section>
        );
      case '3.4':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.4 — Género más popular</h2>
            {descriptions['3.4']}
          </section>
        );
      case '3.5':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.5 — Usuarios sin películas</h2>
            {descriptions['3.5']}
          </section>
        );
      case '3.6':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">3.6 — Promedio por país</h2>
            {descriptions['3.6']}
          </section>
        );
      case '4.1':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.1 — Películas por director</h2>
            {descriptions['4.1']}
          </section>
        );
      case '4.2':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.2 — Secciones Cuba/Argentina</h2>
            {descriptions['4.2']}
          </section>
        );
      case '4.3':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.3 — Duración máxima x sección</h2>
            {descriptions['4.3']}
          </section>
        );
      case '4.4':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.4 — Jueces menores 20 años</h2>
            {descriptions['4.4']}
          </section>
        );
      case '4.5':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.5 — Películas premiadas 2011-12</h2>
            {descriptions['4.5']}
          </section>
        );
      case '4.6':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.6 — Cant./prom. por tipo sección</h2>
            {descriptions['4.6']}
          </section>
        );
      case '4.7':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.7 — Películas más laureadas</h2>
            {descriptions['4.7']}
          </section>
        );
      case '4.8':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.8 — Óperas Primas +1 premio</h2>
            {descriptions['4.8']}
          </section>
        );
      case '4.9':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.9 — Jurados 5+ pelis premiadas</h2>
            {descriptions['4.9']}
          </section>
        );
      case '4.10':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">4.10 — Jueces mismo país película</h2>
            {descriptions['4.10']}
          </section>
        );
      case '5.1':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">5.1 — 3FN y BCFN</h2>
            {descriptions['5.1']}
          </section>
        );
      case '5.2':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">5.2 — PPDF</h2>
            {descriptions['5.2']}
          </section>
        );
      case '5.3':
        return (
          <section className="flex-1 bg-white p-8 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">5.3 — PLJ</h2>
            {descriptions['5.3']}
          </section>
        );
      default:
        return (
          <section className="flex-1 bg-slate-100 flex items-center justify-center text-slate-400">
            Seleccione un ejercicio del menú lateral.
          </section>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-3 shadow-md flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-lg font-bold">Bases de Datos I — Examen Final</h1>
          <p className="text-xs opacity-90">Resolución Paso a Paso</p>
        </div>
        <div className="text-right text-xs">
          <p className="font-semibold">Nombre: Jorge / Alumno</p>
          <p className="opacity-80">Grupo: CC 2025-2026</p>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">
        <SidebarMenu
          open={openExercise}
          onToggle={setOpenExercise}
          activeExercise={activeExercise}
          onSelect={setActiveExercise}
        />
        <main className="flex-1 flex overflow-hidden">
          {mainContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
