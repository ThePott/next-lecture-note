/app/page.jsx에 현재 프로젝트 root 경로 기준으로 생성되어있는 모든 파일(+폴더) 이름 렌더링해주세요. (depth는 1차원)
ex) public, src, README.md, package.json, .git, .gitignore 등




상품 상세페이지에서 받은 상품 id를 기준으로 아래 api를 호출해서, response 값(userId, id, title, body)을 JSON.stringify로 렌더링해주세요. 
단, 상품 상페이지가 마운트 되기 전에 api 호출이 이루어져야 합니다.(useEffect()를 통한 api 호출 X)

API_URL => https://jsonplaceholder.typicode.com/posts/:id