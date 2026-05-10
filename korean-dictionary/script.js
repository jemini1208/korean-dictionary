const dictionary = {
  "사과": "먹는 과일 또는 미안하다는 뜻",
  "학교": "학생들이 공부하는 곳",
  "비행기": "하늘을 나는 교통수단",
  "고양이": "사람과 함께 사는 동물"
};

function searchWord() {

  const input =
    document.getElementById("searchInput").value;

  const result =
    document.getElementById("result");

  if (dictionary[input]) {

    result.innerHTML =
      "<b>" + input + "</b>: " + dictionary[input];

  } else {

    result.innerHTML =
      "단어를 찾을 수 없습니다.";

  }
}