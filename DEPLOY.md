# GitHub → Vercel 배포 가이드

## 1단계: Git 저장소 초기화 및 GitHub에 푸시

### 1.1 Git 저장소 초기화
```bash
git init
```

### 1.2 모든 파일 추가
```bash
git add .
```

### 1.3 첫 커밋 생성
```bash
git commit -m "Initial commit: SPEAKCAT 프로젝트"
```

### 1.4 GitHub에서 새 저장소 생성
1. GitHub.com에 로그인
2. 우측 상단의 "+" 버튼 클릭 → "New repository" 선택
3. 저장소 이름 입력 (예: `speakcat`)
4. Public 또는 Private 선택
5. "Create repository" 클릭
6. 생성된 저장소의 URL을 복사 (예: `https://github.com/사용자명/speakcat.git`)

### 1.5 원격 저장소 연결 및 푸시
```bash
git remote add origin https://github.com/사용자명/speakcat.git
git branch -M main
git push -u origin main
```

## 2단계: Vercel에 배포

### 2.1 Vercel 계정 생성 및 로그인
1. [vercel.com](https://vercel.com) 접속
2. "Sign Up" 클릭
3. "Continue with GitHub" 선택하여 GitHub 계정으로 로그인

### 2.2 새 프로젝트 추가
1. Vercel 대시보드에서 "Add New..." → "Project" 클릭
2. GitHub 저장소 목록에서 `speakcat` 저장소 선택
3. "Import" 클릭

### 2.3 프로젝트 설정
- **Framework Preset**: "Other" 또는 "Other" 선택
- **Root Directory**: `./` (기본값 유지)
- **Build Command**: 비워두기 (정적 사이트이므로 빌드 불필요)
- **Output Directory**: 비워두기

### 2.4 배포 실행
1. "Deploy" 버튼 클릭
2. 배포가 완료되면 자동으로 URL이 생성됩니다 (예: `speakcat.vercel.app`)

## 3단계: 커스텀 도메인 설정 (선택사항)

1. Vercel 프로젝트 설정에서 "Domains" 탭 클릭
2. 원하는 도메인 입력
3. DNS 설정 안내에 따라 도메인을 연결

## 자동 배포

GitHub에 코드를 푸시하면 Vercel이 자동으로 재배포합니다:
```bash
git add .
git commit -m "변경사항 설명"
git push
```

## 문제 해결

### 배포 실패 시
- Vercel 대시보드의 "Deployments" 탭에서 로그 확인
- `vercel.json` 파일이 올바른지 확인

### 파일이 표시되지 않을 때
- `index.html`이 프로젝트 루트에 있는지 확인
- `.gitignore`에 필요한 파일이 제외되지 않았는지 확인

