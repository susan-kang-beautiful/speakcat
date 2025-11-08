// 고양이 상태 관리
let catState = {
    mood: '행복함 😊',
    energy: 100,
    friendship: 50,
    eyeType: 'normal',
    furColor: 'orange',
    mouthType: 'normal',
    clothes: 'bow'
};

// 현재 활성화된 메뉴
let activeMenu = 'home';

// DOM 요소
const cat = document.getElementById('cat');
const catStatus = document.getElementById('catStatus');
const contentArea = document.getElementById('contentArea');
const navItems = document.querySelectorAll('.nav-item');
const contentPanels = document.querySelectorAll('.content-panel');

// 메뉴 전환
function switchMenu(menu) {
    activeMenu = menu;
    
    // 네비게이션 활성화 상태 업데이트
    navItems.forEach(item => {
        if (item.dataset.menu === menu) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // 콘텐츠 패널 전환
    contentPanels.forEach(panel => {
        panel.classList.remove('active');
    });
    
    const panelMap = {
        'commands': 'commandsPanel',
        'touch': 'touchPanel',
        'home': 'homePanel',
        'customize': 'customizePanel',
        'settings': 'settingsPanel'
    };
    
    const activePanel = document.getElementById(panelMap[menu]);
    if (activePanel) {
        activePanel.classList.add('active');
    }
    
    // 홈 메뉴일 때 상태 업데이트
    if (menu === 'home') {
        updateStatusDisplay();
    }
}

// 네비게이션 클릭 이벤트
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const menu = item.dataset.menu;
        switchMenu(menu);
    });
});

// 고양이 상태 표시 업데이트
function updateStatusDisplay() {
    document.getElementById('mood').textContent = catState.mood;
    document.getElementById('energy').textContent = catState.energy + '%';
    document.getElementById('friendship').textContent = catState.friendship;
}

// 고양이 만지기 기능
let touchCount = 0;
const touchMessages = [
    '야옹! 😸',
    '으르르르... 😊',
    '좋아요! 더 만져주세요! 😻',
    '행복해요! 🥰',
    '야옹야옹! 😺'
];

cat.addEventListener('click', () => {
    if (activeMenu === 'touch') {
        touchCount++;
        const message = touchMessages[touchCount % touchMessages.length];
        document.getElementById('touchFeedback').textContent = message;
        
        // 고양이 애니메이션
        cat.style.transform = 'scale(0.95)';
        setTimeout(() => {
            cat.style.transform = 'scale(1)';
        }, 200);
        
        // 친밀도 증가
        if (catState.friendship < 100) {
            catState.friendship += 1;
            updateStatusDisplay();
        }
        
        // 고양이 반응
        showCatReaction(message);
    }
});

// 고양이 반응 표시
function showCatReaction(message) {
    const statusText = catStatus.querySelector('.status-text');
    statusText.textContent = message;
    
    setTimeout(() => {
        statusText.textContent = '안녕하세요! 저는 고양이예요 😸';
    }, 2000);
}

// 명령어 기능
const commandInput = document.getElementById('commandInput');
const sendCommandBtn = document.getElementById('sendCommand');
const commandsList = document.getElementById('commandsList');

// 명령어 데이터베이스
const commands = {
    '안녕': '안녕하세요! 반가워요! 😸',
    '놀자': '좋아요! 같이 놀아요! 🎾',
    '먹자': '배고파요! 먹이를 주세요! 🐟',
    '자자': 'Zzz... 잠이 와요... 😴',
    '사랑해': '나도 사랑해요! 😻',
    '안녕하세요': '안녕하세요! 반가워요! 😸',
    '놀아줘': '좋아요! 같이 놀아요! 🎾',
    '먹어줘': '배고파요! 먹이를 주세요! 🐟',
    '잠자자': 'Zzz... 잠이 와요... 😴',
    '고양이': '네! 저예요! 😸'
};

function addCommandToHistory(command, response) {
    const commandItem = document.createElement('div');
    commandItem.className = 'command-item';
    commandItem.innerHTML = `<strong>${command}</strong> - ${response}`;
    commandsList.insertBefore(commandItem, commandsList.firstChild);
}

function processCommand(command) {
    const lowerCommand = command.toLowerCase().trim();
    
    // 명령어 데이터베이스에서 찾기
    for (const [key, value] of Object.entries(commands)) {
        if (lowerCommand.includes(key.toLowerCase())) {
            addCommandToHistory(command, value);
            showCatReaction(value);
            
            // 명령어에 따른 상태 변경
            if (key.includes('놀') || key.includes('놀자')) {
                catState.energy = Math.max(0, catState.energy - 10);
                catState.mood = '신나함 🎉';
            } else if (key.includes('먹') || key.includes('먹자')) {
                catState.energy = Math.min(100, catState.energy + 20);
                catState.mood = '배부름 😋';
            } else if (key.includes('자') || key.includes('잠')) {
                catState.energy = Math.min(100, catState.energy + 30);
                catState.mood = '졸림 😴';
            } else if (key.includes('사랑')) {
                catState.friendship = Math.min(100, catState.friendship + 5);
                catState.mood = '행복함 😊';
            }
            
            updateStatusDisplay();
            return;
        }
    }
    
    // 기본 응답
    const defaultResponse = '무엇을 도와드릴까요? 😸';
    addCommandToHistory(command, defaultResponse);
    showCatReaction(defaultResponse);
}

sendCommandBtn.addEventListener('click', () => {
    const command = commandInput.value;
    if (command.trim()) {
        processCommand(command);
        commandInput.value = '';
    }
});

commandInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendCommandBtn.click();
    }
});

// 고양이 꾸미기 기능
const optionButtons = document.querySelectorAll('.option-btn');

optionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const customizeType = btn.dataset.customize;
        const value = btn.dataset.value;
        
        // 버튼 활성화 상태 업데이트
        const siblings = btn.parentElement.querySelectorAll('.option-btn');
        siblings.forEach(sibling => sibling.classList.remove('active'));
        btn.classList.add('active');
        
        // 고양이 스타일 적용
        applyCustomization(customizeType, value);
    });
});

function applyCustomization(type, value) {
    // 기존 클래스 제거
    if (type === 'eye') {
        cat.classList.remove('eye-normal', 'eye-big', 'eye-sleepy');
        cat.classList.add(`eye-${value}`);
        catState.eyeType = value;
    } else if (type === 'fur') {
        cat.classList.remove('fur-orange', 'fur-gray', 'fur-white', 'fur-black');
        cat.classList.add(`fur-${value}`);
        catState.furColor = value;
    } else if (type === 'mouth') {
        cat.classList.remove('mouth-normal', 'mouth-smile', 'mouth-surprised');
        cat.classList.add(`mouth-${value}`);
        catState.mouthType = value;
    } else if (type === 'clothes') {
        const bow = cat.querySelector('.cat-bow');
        if (value === 'none') {
            bow.style.display = 'none';
        } else {
            bow.style.display = 'block';
        }
        catState.clothes = value;
    }
    
    showCatReaction('꾸미기 완료! 예쁘죠? ✨');
}

// 로그인 기능
const loginModal = document.getElementById('loginModal');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginForm = document.getElementById('loginForm');
const closeModal = document.querySelector('.close-modal');
const deleteAccountBtn = document.getElementById('deleteAccountBtn');

let isLoggedIn = false;

loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // 간단한 로그인 처리 (실제로는 서버와 통신)
    if (username && password) {
        isLoggedIn = true;
        document.getElementById('loginStatus').textContent = `로그인됨 (${username})`;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        loginModal.classList.remove('active');
        loginForm.reset();
        showCatReaction('로그인 환영해요! 😸');
    }
});

logoutBtn.addEventListener('click', () => {
    isLoggedIn = false;
    document.getElementById('loginStatus').textContent = '로그인되지 않음';
    loginBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
    showCatReaction('로그아웃 되었어요. 안녕히 가세요! 👋');
});

deleteAccountBtn.addEventListener('click', () => {
    if (confirm('정말로 회원 탈퇴하시겠습니까? 모든 데이터가 삭제됩니다.')) {
        isLoggedIn = false;
        document.getElementById('loginStatus').textContent = '로그인되지 않음';
        loginBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        showCatReaction('회원 탈퇴가 완료되었어요. 안녕히 가세요! 😿');
        alert('회원 탈퇴가 완료되었습니다.');
    }
});

// 초기화
updateStatusDisplay();
switchMenu('home');

// 고양이 눈 깜빡임 애니메이션
setInterval(() => {
    const pupils = document.querySelectorAll('.cat-pupil');
    pupils.forEach(pupil => {
        pupil.style.transform = 'translate(-50%, -50%) scale(0.1)';
        setTimeout(() => {
            pupil.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 150);
    });
}, 3000);

// 고양이 상태 자동 업데이트
setInterval(() => {
    if (catState.energy > 0) {
        catState.energy = Math.max(0, catState.energy - 1);
    }
    
    if (catState.energy < 30) {
        catState.mood = '피곤함 😴';
    } else if (catState.energy < 60) {
        catState.mood = '보통 😊';
    } else {
        catState.mood = '행복함 😊';
    }
    
    if (activeMenu === 'home') {
        updateStatusDisplay();
    }
}, 10000); // 10초마다

