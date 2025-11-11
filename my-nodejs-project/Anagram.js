//By using frequency counter time complexity of this anagram is O(n)
const isAnagram = (str1, str2) => {
  if(str1.length !== str2.length) {
    return false;
  }
  let fq1 = {};
  for(let i of str1) {
    fq1[i] = (fq1[i] || 0) + 1
    /* if(fq1[i]) {
      fq1[i] +=1;
    }
    else {
      fq1[i] = 1
    } */
  }
  console.log(fq1)

  for(let i of str2) {
    if(!fq1[i]) {
      return false;
    }
    else {
      fq1[i] -= 1;
    }
  }
  return true;
}

//isAnagram('anagram', 'nagaram') // true
//isAnagram("rat","car")) // false
//isAnagram('awesome', 'awesom') // false

console.log(isAnagram('awesomekk', 'awesome'))