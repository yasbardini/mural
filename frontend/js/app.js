
const API_URL = '/api';
let currentStudentId = '';
let swRegistration = null;

// Registro do Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(reg => {
            console.log('Service Worker registrado!', reg);
            swRegistration = reg;
        })
        .catch(err => console.error('Erro ao registrar SW:', err));
}

async function login() {
    const id = document.getElementById('studentId').value.trim();
    if (!id) return alert('Por favor, informe sua matrícula.');
    
    currentStudentId = id;
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('dashboard-section').classList.remove('hidden');
    
    loadPosts();
}

// Converter Base64 URL-safe para Uint8Array
function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

async function savePreferences() {
    const checkboxes = document.querySelectorAll('.categories-grid input[type="checkbox"]:checked');
    const categories = Array.from(checkboxes).map(cb => cb.value);
    
    let subscription = null;

    // Solicitar permissão para Notificações e criar Inscrição (Push Subscription)
    if (swRegistration && 'PushManager' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            try {
                const response = await fetch(`${API_URL}/vapidPublicKey`);
                const vapidPublicKey = await response.text();
                const convertedVapidKey = urlBase64ToUint8Array(vapidPublicKey);
                
                subscription = await swRegistration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: convertedVapidKey
                });
            } catch (err) {
                console.error('Falha ao assinar push:', err);
            }
        }
    }

    // Enviar para o servidor
    try {
        const res = await fetch(`${API_URL}/students/preferences`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ studentId: currentStudentId, categories, subscription })
        });
        
        if (res.ok) {
            document.getElementById('save-status').innerHTML = '✅ Preferências salvas e notificações ativadas!';
            loadPosts();
        }
    } catch (err) {
        console.error(err);
    }
}

async function loadPosts() {
    try {
        const res = await fetch(`${API_URL}/posts/${currentStudentId}`);
        const posts = await res.json();
        
        const list = document.getElementById('posts-list');
        list.innerHTML = '';
        
        if(posts.length === 0) {
            list.innerHTML = '<p class="empty-state">Nenhuma publicação nas suas categorias ainda.</p>';
            return;
        }

        posts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'post-item';
            div.innerHTML = `
                <span class="post-category">${post.category}</span>
                <div class="post-text">${post.text}</div>
            `;
            list.appendChild(div);
        });
    } catch (err) {
        console.error(err);
    }
}
