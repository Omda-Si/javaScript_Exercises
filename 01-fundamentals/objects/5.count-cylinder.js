class Cylinder{

    Constructor(raduis, height){
        this.raduis = raduis;
        this.height = height;
    }

    volume(){
        return (Math.PI * this.raduis ** 2 * this.height).toFixed(4);
    }
}

const cylinder1 = new Cylinder(4,6);
let v1 = cylinder1.volume();
console.log(v1);