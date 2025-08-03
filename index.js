var express = require('express')
var patch = require('path')
var bodyParser = require('body-parser')

var app = express();
app.set('views', path.join(__dirname, 'public/views'))
app.set('view engine', 'jade')
app.use(express.static(path.join(__dirname, 'public')))

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}))

app.get('/', function(req, res){

})
app.listen(3000);