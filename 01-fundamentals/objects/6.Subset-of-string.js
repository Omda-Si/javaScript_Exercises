String.prototype.Subset = function(){
   
    const subset =[];
    for(let i = 0 ;i <this.length;i++){
        for(let j = i+1;j<this.length;j++){
         subset.push(this.slice(i,j));
        }
    }
    return subset;
}

console.log("dog".Subset());