/*function log(message){
    console.log(message)
}
var message = 'Hello World!';
log(message);


enum Color{Red = 0, Green = 1, Blue = 2, Purple = 3};
let backgroundColor = Color.Red;*/

//TYPE ASSRETIONS
/*let message;
message = 'abc';
let endsWithC = (<string>message).endsWith('c');*/

//ARROW FUNCTIONS = just like in JS
//ARROW FUNCTIONS(inline annotaions)
/*let drawPoint = (point: {x:number, y:number}) => {
  // . . .  
}
drawPoint({
    x: 1,
    y: 2
})*/

//INTERFACES
/*interface Point{
    x: number,
    y: number
}
let drawPoint = (point: Point) => {
  // . . .  
}
drawPoint({
    x: 1,
    y: 2
})*/

//CLASSES
/*class Point{
    x: number;
    y: number;

    draw(){
        console.log('X:' + this.x +',Y: ' + this.y);
    }

    getDistance(another: Point){
        //...
    }
}

//OBJECTS
let point = new Point();
point.x=2;
point.y=55;
point.draw();*/

//CONSTRUCTORS
/*class Point{
    x: number | undefined;
    y: number | undefined;

    constructor(x?: number,y?:number){
        this.x = x;
        this.y = y;
    }


    draw(){
        console.log('X:' + this.x +',Y: ' + this.y);
    }
}


let point = new Point();
point.draw();*/

//ACCESS MODIFIERS
/*class Point{
    private x: number | undefined;
    private y: number | undefined;

    constructor(x?: number,y?:number){
        this.x = x;
        this.y = y;
    }

    draw(){
        console.log('X:' + this.x +',Y: ' + this.y);
    }
}

let point = new Point();
point.draw();*/

//ACCESS MODIFIERS IN CONSTRUCTOR PARAMETERS
/*class Point{
    constructor(private x?: number,private y?:number){
    }

    draw(){
        console.log('X:' + this.x +',Y: ' + this.y);
    }
}

let point = new Point();
point.draw();*/

//PROPERTIES
/*class Point{
    constructor(private _x?: number,private _y?:number){
    }

    draw(){
        console.log('X:' + this._x +',Y: ' + this._y);
    }

    get x(){
        return this._x;
    }

    set x(val){
        if(val < 0)
            throw new Error('Value cannot be less tha zero!')
        this._x = val;
    }
}

let point = new Point();
let e = point.x;
point.x = 10;
point.draw();*/
