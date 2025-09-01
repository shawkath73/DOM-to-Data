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
var Point = /** @class */ (function () {
    function Point() {
    }
    Point.prototype.draw = function () {
        console.log('X:' + this.x + ',Y: ' + this.y);
    };
    Point.prototype.getDistance = function (another) {
        //...
    };
    return Point;
}());
//OBJECTS
var point = new Point();
point.x = 2;
point.y = 55;
point.draw();
