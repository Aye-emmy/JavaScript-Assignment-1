let myAge='20';
console.log(myAge);

let chr=prompt('Type in your Single Character');
if(chr=='a'|| chr=='e' || chr=='i' || chr=='o' || chr=='u'){
    console.log('This is a vowel');

}else if(chr=='b' || chr=='c' || chr=='d' || chr=='f' || chr=='g' || chr=='h' || chr=='j' || chr=='k' || chr=='l' || chr=='m' || chr=='n' || chr=='p' || chr=='q' || chr=='r' || chr=='s' || chr=='t' || chr=='v' || chr=='w' || chr=='x' || chr=='y' || chr=='z'){
    console.log('This is a consonant');

}else if(chr=='0' || chr=='1' || chr=='2' || chr=='3' || chr=='4' || chr=='5' || chr=='6' || chr=='7' || chr=='8' || chr=='9'){
    console.log('This is a number');

}else if(chr=='`' || chr=='~' || chr=='!' || chr=='@' || chr=='#' || chr=='$' || chr=='%' || chr=='^' || chr=='&' || chr=='*' || chr=='(' || chr==')' || chr=='-' || chr=='_' || chr=='=' || chr=='+' || chr=='[' || chr==']' || chr=='{' || chr=='}' || chr=='|' || chr=='/' || chr=='"' || chr==';' || chr==':' || chr=='?' || chr=='.' || chr=='>' || chr==',' || chr=='<'){
    console.log('This is a Special Character');

}else{
    console.log('I do not know, was not included')
};
//There are some special characters that could not be included like "'" and "\"