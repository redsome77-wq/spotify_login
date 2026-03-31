//id admin pw 1234
//위 정보 하나라도 틀리면 로그인 실패
//위 정보 모두 맞으면 로그인 성공
//하나라도 미입력시 입력하라는 경고 출력
//아이디 미입력하고 버튼 누르면 아이디 미입력경고
//pw 미입력하고 버튼 누르면 pw 미입력경고

const userId = document.querySelector('#sign_id');
const userPw = document.querySelector('#sign_pw');
const loginBtn = document.querySelector('#sign_btn');
const errMsg = document.querySelectorAll('.err');
console.log(userId, userPw, loginBtn, errMsg);

loginBtn.addEventListener('click', function(){ //버튼클릭시 실행되는 함수
    //아이디,비밀번호 미입력 후 버튼 누를 시 경고 출력
    const idChck = userId.value;
    const pwChck = userPw.value;
    //if(idChck == '')errMsg[0].style.display='block';
    //if(pwChck == '')errMsg[1].style.display='block';
    //if~else 활용 한세트 조건문 만들기
    if(idChck == ''){//아이디 입력값이 빈문자열이면 참
        errHide();
        errMsg[0].style.display='block';
    } else if (pwChck == '') {//아이디값이 빈문자열이 아니고 pw값이 빈문자열이면 참
        errHide();
        errMsg[1].style.display='block';
    } else if (idChck != 'admin' || pwChck != 1234){ //아이디, pw가 빈문자열이 아니고 아이디가 admin이 아닐시 참
        errHide();
        errMsg[2].style.display='block';
    } else { //위 모든 조건이 거짓일때 출력 // = else if (idChck == 'admin' && pwChck == 1234)
        errHide();
        alert('로그인 성공');
    }
});

function errHide(){
    errMsg[0].style.display='none';
    errMsg[1].style.display='none';
    errMsg[2].style.display='none';
};