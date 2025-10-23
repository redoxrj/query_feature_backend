import express from 'express'
import {getSavedQueries, saveUserQueries} from './queryFeature.controller.js'

const queryFeatureRouter = express.Router()

queryFeatureRouter.get('/getSavedQueries',getSavedQueries)
queryFeatureRouter.post('/saveUserQueries',saveUserQueries)


export default queryFeatureRouter