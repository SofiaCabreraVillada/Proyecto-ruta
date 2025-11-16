//* ================================
//   LOGIN – ADMIN / EMPLEADO
//================================= */

const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");

// Cambio entre login y registro
if (registerBtn) {
    registerBtn.addEventListener("click", () => container.classList.add("active"));
}
if (loginBtn) {
    loginBtn.addEventListener("click", () => container.classList.remove("active"));
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const user = document.getElementById("adminUser").value.trim();
        const pass = document.getElementById("adminPass").value.trim();

        // Usuarios válidos (por ahora sin base de datos)
        const adminUser = "admin";
        const adminPass = "1234";

        const empleadoUser = "empleado";
        const empleadoPass = "1234";

        // Validar ADMIN
        if (user === adminUser && pass === adminPass) {
            window.location.href = "adminprincipal.html";
            return;
        }

        // Validar EMPLEADO
        if (user === empleadoUser && pass === empleadoPass) {
            window.location.href = "horariocondu.html";
            return;
        }

        // Si no coincide:
        alert("Usuario o contraseña incorrectos");
    });
}


/* ================================
   LOGIN – EMPLEADO (FORMULARIO APARTE)
================================= */

// Si tienes otro login exclusivo para empleados
const loginEmpleadoForm = document.getElementById("loginEmpleado");

if (loginEmpleadoForm) {
    loginEmpleadoForm.addEventListener("submit", function (event) {
        event.preventDefault();
        window.location.href = "horariocondu.html";
    });
}



/* ================================
   CALENDARIO INTERACTIVO
================================= */

const monthName = document.getElementById("monthName");
const calendarDays = document.getElementById("calendarDays");

const modalHorario = document.getElementById("modalHorario");
const rutaInput = document.getElementById("rutaInput");
const conductorInput = document.getElementById("conductorInput");
const monitorInput = document.getElementById("monitorInput");

let selectedDay = null;
let current = new Date();

if (monthName && calendarDays) {

    function renderCalendar() {
        const year = current.getFullYear();
        const month = current.getMonth();

        monthName.textContent = current.toLocaleString("es-ES", { month: "long", year: "numeric" });

        const firstDay = new Date(year, month, 1).getDay() || 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        calendarDays.innerHTML = "";

        for (let i = 1; i < firstDay; i++) {
            calendarDays.innerHTML += `<div></div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            calendarDays.innerHTML += `
                <div class="day" data-day="${day}">
                    <strong>${day}</strong>
                </div>
            `;
        }
    }

    renderCalendar();

    document.getElementById("prevMonth").onclick = () => {
        current.setMonth(current.getMonth() - 1);
        renderCalendar();
    };

    document.getElementById("nextMonth").onclick = () => {
        current.setMonth(current.getMonth() + 1);
        renderCalendar();
    };

    calendarDays.addEventListener("click", (e) => {
        if (e.target.closest(".day")) {
            selectedDay = e.target.closest(".day");
            modalHorario.style.display = "flex";
        }
    });

    document.getElementById("guardarHorario").onclick = () => {
        const ruta = rutaInput.value;
        const conductor = conductorInput.value;
        const monitor = monitorInput.value;

        if (ruta && conductor && monitor) {
            selectedDay.innerHTML = `
                <strong>${selectedDay.dataset.day}</strong>
                <div class="event">Ruta ${ruta}</div>
                <div class="event">${conductor}</div>
                <div class="event">${monitor}</div>
            `;
        }

        rutaInput.value = "";
        conductorInput.value = "";
        monitorInput.value = "";

        modalHorario.style.display = "none";
    };

    document.getElementById("cerrarModalHorario").onclick = () => {
        modalHorario.style.display = "none";
    };
}



/* ================================
   CONDUCTORES Y MONITORES
================================= */

const buscar = document.getElementById("buscarPersonal");
const filtro = document.getElementById("filtroRol");
const tarjetas = document.querySelectorAll(".personal-card");

function filtrar() {
    const texto = buscar.value.toLowerCase();
    const rol = filtro.value;

    tarjetas.forEach(card => {
        const nombre = card.querySelector("h3").textContent.toLowerCase();
        const cardRol = card.dataset.rol;

        const coincideNombre = nombre.includes(texto);
        const coincideRol = rol === "Todos" || rol === cardRol;

        card.style.display = coincideNombre && coincideRol ? "flex" : "none";
    });
}

if (buscar) buscar.addEventListener("input", filtrar);
if (filtro) filtro.addEventListener("change", filtrar);



/* ================================
   MÓDULO DE VEHÍCULOS
================================= */

const modalVehiculo = document.getElementById("modalVehiculo");
const btnAbrirVehiculo = document.getElementById("btnAddVehiculo");
const btnCerrarVehiculo = document.querySelector("#modalVehiculo .close");

let editando = null;

if (btnAbrirVehiculo) {
    btnAbrirVehiculo.onclick = () => {
        editando = null;
        document.getElementById("modalTitle").textContent = "Nuevo Vehículo";

        document.getElementById("placa").value = "";
        document.getElementById("modelo").value = "";
        document.getElementById("capacidad").value = "";
        document.getElementById("estado").value = "disponible";

        modalVehiculo.style.display = "flex";
    };
}

if (btnCerrarVehiculo) {
    btnCerrarVehiculo.onclick = () => modalVehiculo.style.display = "none";
}

window.onclick = e => {
    if (e.target === modalVehiculo) modalVehiculo.style.display = "none";
};

const formVehiculo = document.getElementById("formVehiculo");

if (formVehiculo) {
    formVehiculo.addEventListener("submit", (e) => {
        e.preventDefault();

        const placa = document.getElementById("placa").value;
        const modelo = document.getElementById("modelo").value;
        const capacidad = document.getElementById("capacidad").value;
        const estado = document.getElementById("estado").value;

        if (editando) {
            editando.querySelector("h3").textContent = placa;
            editando.querySelector(".modelo").textContent = modelo;
            editando.querySelector(".capacidad").textContent = `${capacidad} pasajeros`;

            const badge = editando.querySelector(".estado");
            badge.className = `estado ${estado}`;
            badge.textContent =
                estado === "disponible" ? "Disponible" :
                estado === "ocupado" ? "Ocupado" :
                "En mantenimiento";

        } else {
            const card = document.createElement("div");
            card.classList.add("vehiculo-card");

            card.innerHTML = `
                <img src="imagenes/default.png" alt="Vehículo">
                <h3>${placa}</h3>
                <p><strong>Modelo:</strong> <span class="modelo">${modelo}</span></p>
                <p><strong>Capacidad:</strong> <span class="capacidad">${capacidad} pasajeros</span></p>
                <span class="estado ${estado}">
                    ${estado === "disponible" ? "Disponible" :
                      estado === "ocupado" ? "Ocupado" : "En mantenimiento"}
                </span>

                <div class="acciones">
                    <button class="btn-edit">Editar</button>
                    <button class="btn-delete">Eliminar</button>
                </div>
            `;

            document.querySelector(".vehiculos-grid").appendChild(card);
            activarBotones(card);
        }

        modalVehiculo.style.display = "none";
    });
}

function activarBotones(card) {

    const btnEdit = card.querySelector(".btn-edit");
    const btnDelete = card.querySelector(".btn-delete");

    btnEdit.onclick = () => {
        editando = card;

        document.getElementById("modalTitle").textContent = "Editar Vehículo";

        document.getElementById("placa").value = card.querySelector("h3").textContent;
        document.getElementById("modelo").value = card.querySelector(".modelo").textContent;
        document.getElementById("capacidad").value =
            parseInt(card.querySelector(".capacidad").textContent);

        const estadoActual = card.querySelector(".estado").classList[1];
        document.getElementById("estado").value = estadoActual;

        modalVehiculo.style.display = "flex";
    };

    btnDelete.onclick = () => {
        if (confirm("¿Eliminar este vehículo?")) {
            card.remove();
        }
    };
}

document.querySelectorAll(".vehiculo-card").forEach(activarBotones);



