// 1. OOP - Class Mahasiswa
class Mahasiswa {
    constructor(nama, nim, jurusan, email) {
        this.nama = nama;
        this.nim = nim;
        this.jurusan = jurusan;
        this.email = email;
    }

    static validate(data) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (data.nama.length < 3) throw new Error("Nama minimal 3 karakter");
        if (!emailRegex.test(data.email)) throw new Error("Format Email Salah");
        return true;
    }
}

// 2. State & Storage (File I/O Alternatif)
let dataMahasiswa = JSON.parse(localStorage.getItem('mhsData')) || [];

const form = document.getElementById('mhsForm');
const tableBody = document.getElementById('mhsBody');

// 3. Fitur Simpan Data (Try-Catch)
form.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
        const mhs = new Mahasiswa(
            document.getElementById('nama').value,
            document.getElementById('nim').value,
            document.getElementById('jurusan').value,
            document.getElementById('email').value
        );

        Mahasiswa.validate(mhs);
        dataMahasiswa.push(mhs);
        saveAndRender();
        form.reset();
    } catch (err) {
        alert("Validasi Gagal: " + err.message);
    }
});

// 4. Fitur Sort (Bubble Sort) - O(n^2)
function sortData(order) {
    let n = dataMahasiswa.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            let shouldSwap = order === 'asc' 
                ? dataMahasiswa[j].nama > dataMahasiswa[j+1].nama 
                : dataMahasiswa[j].nama < dataMahasiswa[j+1].nama;
            if (shouldSwap) {
                [dataMahasiswa[j], dataMahasiswa[j+1]] = [dataMahasiswa[j+1], dataMahasiswa[j]];
            }
        }
    }
    renderTable(dataMahasiswa);
}

// 5. Fitur Search (Linear Search) - O(n)
document.getElementById('searchBar').addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = dataMahasiswa.filter(m = > 
        m.nama.toLowerCase().includes(keyword) || m.nim.includes(keyword)
    );
    renderTable(filtered);
});

// 6. Render & Delete
function renderTable(data = dataMahasiswa) {
    tableBody.innerHTML = '';
    data.forEach((m, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${m.nama}</td>
                <td>${m.nim}</td>
                <td>${m.jurusan}</td>
                <td>${m.email}</td>
                <td>
                    <button class="btn-del" onclick="hapusMhs(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function hapusMhs(index) {
    dataMahasiswa.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('mhsData', JSON.stringify(dataMahasiswa));
    renderTable();
}

// Initial Load
renderTable();