#!/bin/bash

# TODO: depreacted

cd client
npm run build

cd ../server
npm run build
npm start
