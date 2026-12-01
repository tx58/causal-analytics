// Transcripts of the voice-over, auto-generated from the recordings (faster-whisper large-v3-turbo).
// Written by ../../insert_recordings.py. Times are seconds into each slide's clip.
window.TRANSCRIPTS = {
"title": [
[
0.0,
"Hello, and welcome to the last module."
],
[
2.9,
"We look at a regression whose Y is zero or one, we run the nonlinear regressions in Python, and we ask how to choose the model that predicts best."
]
],
"how-to": [
[
0.0,
"A quick tour of this page. Every slide has its own short voiceover. Press the space bar or the play"
],
[
6.8,
"button to hear it and change the speed at the bottom right. You can decide the pace and use the arrow,"
],
[
13.7,
"keys or the list of slides on the left. If you prefer to sit back, turn on the auto advance and"
],
[
19.4,
"the page plays like a video. It stops on the slides where you have something to do. The transcript"
],
[
25.2,
"is under each slide, so you can read instead of listening if you like. Slides marked try it"
],
[
31.2,
"have some small simulation exercises. The codes runs Python inside the page, so you don't need to"
],
[
37.8,
"install anything, but if you like, you can also try the codes on Google Colab. For the exam,"
],
[
44.3,
"focus on ideas but not really about memorizing the formularies. The derivations are those for you to"
],
[
54.0,
"see where the results come from. You don't need to learn to reproduce those results."
]
],
"roadmap": [
[
0.0,
"The module has three parts."
],
[
2.0,
"Part one is about a Y that takes only two values, like survived or not."
],
[
7.1,
"We will use the linear probability model."
],
[
10.5,
"Part two runs the nonlinear regressions in Python: dummies and interactions, quadratics, and logs."
],
[
17.9,
"Part three asks which model predicts best, and why the R squared of the data you have is the wrong guide."
],
[
25.0,
"The Python cells on the page load the five data files for you."
]
],
"lpm-intro": [
[
0.2,
"In this online video, I'm going to discuss the binary dependent variables. So we have talked about how to handle a variable that is binary when the variable is a right-hand side variable,"
],
[
12.2,
"so X variable. There's a special case where sometimes we have a binary variable as our dependent variable."
],
[
19.5,
"So our Y only can take two values, either 1 or 0. So that type of regression has a special name,"
],
[
26.5,
"which is the linear probability model. We're going to tell you why it's got this name."
],
[
31.2,
"But first, we're going to try to motivate this type of analysis. We're going to use a Titanic data set again."
],
[
37.3,
"And it turns out that LPM is exactly the same computationally as OLS, although it has slightly different interpretations."
],
[
45.4,
"We're also going to talk about the limitations of the linear probability model and some additional method we can use to address those limitations."
]
],
"lpm-examples": [
[
0.2,
"So first, motivation. Up to this point, the examples we have looked at all have dependent variables,"
],
[
6.8,
"Y, that takes on many values. So we feel comfortable treating Y as continuous variable. So far,"
],
[
13.8,
"we have allowed regressors to be dummy variables. So a natural question we might come up with is that what if the variable that you're trying to explain,"
],
[
21.5,
"the dependent variable, is a binary variable? So this presents a new challenge. It is not clear what it means to fit lines with data that only takes two values."
],
[
32.9,
"Furthermore, there are lots of examples of binary dependent variables. So that's why I think it's a pretty interesting and important question."
],
[
39.1,
"So for example, you might want to model a consumer's choice of whether to buy a new Apple watch or not."
],
[
45.1,
"So it's a binary choice, buy it or not buy it. You want to study whether a company decides to go public or not."
],
[
51.8,
"A company decides to go bankrupt or not. Whether a firm should put a product on sale or not."
],
[
57.6,
"or in a medical setting, whether somebody is going to recover from an illness or from a disease,"
],
[
62.8,
"or to determine whether a loan is going to default or not, or classify an email as a spam,"
],
[
68.3,
"so on and so forth. And so we have those questions that has a zero or one outcome."
],
[
73.9,
"In the statistics literature, those questions are often referred to as the qualitative dependent variable problems or discrete problems."
],
[
82.7,
"In the machine learning literature, there also has a special name called the classification problem. We want to classify something into different groups."
],
[
92.3,
"One example is this picture of a bird. So you want a machine to figure out whether it's a picture of a bird,"
],
[
99.8,
"yes or no. As you can see, in some sense, the bird shape is quite similar to a plane shape."
],
[
106.0,
"But the plane doesn't have a wing, it doesn't have eyes. So ideally we want the machine to be able to figure out the left-hand picture is a bird and the right-hand side picture is not."
],
[
118.4,
"That's why it's also called classification problems."
]
],
"lpm-data": [
[
0.2,
"So now let's consider an extended version of the Titanic data. Now we have a table that looks like this."
],
[
7.4,
"Not only do we have a Y variable, survive or not which is a binary variable we have the gender the class the age we also have some additional information we have the variable whether the person has a siblings or spouse but the person is has a parents or children and lastly what what's a fare the passenger pay to get on the Titanic"
]
],
"lpm-line": [
[
0.1,
"so"
],
[
3.0,
"we might expect passengers with more expensive tickets to be more likely to survive the trip,"
],
[
8.7,
"right? So what we could do is to plot the fare on the X-axis and the survival on the Y-axis."
],
[
15.1,
"So here we have sort of a continuous fare, continuous X variable, but discrete Y variable."
],
[
21.0,
"And so Y can only take two values, which makes all the scatter point either has a Y value 1 or a Y value 0."
],
[
28.5,
"So they either survive or they don't survive. So you can still fit a linear regression line."
],
[
34.2,
"There's nothing wrong with it by just minimizing the sum of squared residuals. You minimize the distance of each of the points to the regression line,"
],
[
42.7,
"and you're going to get that line."
],
[
47.0,
"The question is how to interpret that."
],
[
49.6,
"The previous line in the graph is just the OLS regression line, which we can just estimate using the same procedure."
],
[
55.7,
"Now, the dependent variable is binary, but we can still see there seems to be a positive relationship between the fare and the survival rate."
],
[
65.1,
"But one of the problems, of course, is the line doesn't actually hit many data points,"
],
[
69.3,
"or it probably wouldn't hit any data points. But you can see the line is going to go from some value to some value,"
],
[
77.2,
"right? And by the way, it can only take the value of 0 or 1. So in this entire region,"
],
[
81.4,
"there's no point in this region at all. But this makes a line, and the scatter plot looks a bit weird."
],
[
87.6,
"So the question is, how do we think about the regression? How should we interpret the regression?"
],
[
91.4,
"So that's the key here."
]
],
"lpm-prob": [
[
0.2,
"So for example, if we have fare equal to 50, we can calculate the predicted level of survive,"
],
[
6.3,
"which is 0.44. Now we know survive can only take two values, either one or zero."
],
[
11.3,
"Now what does this 0.44 mean? So one intuitive way to interpret the 0.44 is that you might want to say the probability of having survive is estimated to be 44%."
],
[
21.4,
"So instead of saying the predicted outcome is going to be one or zero, we are going to interpret the predicted outcome as a probability itself."
]
],
"lpm-why": [
[
0.2,
"Now, is it a legitimate interpretation? It turns out it is, because first of all, recall what the OLS assumption is."
],
[
9.1,
"The underlying OLS assumption is conditional expectation of Y is going to be a linear function of X."
],
[
14.7,
"So this is essentially our underlying assumption of running a linear regression, which is expected value of Y conditional on all the X's is going to equal to a linear function."
],
[
25.1,
"Now, if Y is a binary variable, it only takes a value 0, 1. It has a very interesting property,"
],
[
31.9,
"which is its expected value is going to be the probability that Y equals 1 occur."
],
[
37.2,
"Why? Because if Y only takes 1 or 0 as a Bernoulli distribution, the property of the Bernoulli distribution is that expected value of Y is going to equal to the probability of Y equal to 0 plus 1,"
],
[
49.9,
"sorry, Y equal to 1 times 1, plus the probability Y equal to 0 times 0,"
],
[
55.8,
"which is exactly p. So in some sense, it is actually correct to interpret that expected predicted value as a probability."
],
[
66.1,
"So it's pretty nice. For a binary variable, the predicted value from the population regression is going to be the probability that Y equals 1 given X."
],
[
75.9,
"So, therefore, one option of modeling the discrete dependent variable is just to use OLS. And remember,"
],
[
82.6,
"the conditional expectation is now the conditional probability, which is great."
]
],
"lpm-def": [
[
0.2,
"Now, this type of model, when we have the OLS method applied to a binary Y,"
],
[
5.7,
"that is going to be called the linear probability model. But because it models the probability that Y equals to 1 is a linear regression model."
],
[
13.7,
"But intrinsically, it's just OLS. Computationally, it's exactly the same as OLS. But computationally, you won't care whether Y is continuous or discrete."
],
[
23.2,
"You just plug X and Y into that formula."
],
[
26.7,
"Now, the interpretation of beta i is going to measure the expected change in the probability Y equals to 1 occur associated with a unit changing X."
],
[
35.8,
"Now, of course, if X is a dummy variable, and we don't want to interpret X as a slope,"
],
[
41.1,
"right? Instead, beta i is going to measure the change in the probability of Y equals to 1 associated with shifting the di from 0 to 1."
],
[
50.2,
"So again, if X is a dummy variable, we have to take care of how to interpret the dummy variable X."
]
],
"lpm-tools": [
[
0.2,
"Now, most tools of OLS is going to carry over to LPM. So that includes the construction of standard errors,"
],
[
7.2,
"confidence intervals, hypothesis testing, interactions, and things like that. or nonlinear regression."
],
[
13.2,
"But one thing you need to keep in mind is that sort of by definition, you have to use heteroskedasticity-robust standard errors now."
],
[
21.7,
"So because in a linear regression model, it can actually show, it can actually prove that the errors are going to be heteroskedastic."
],
[
30.1,
"It can no longer be homoskedastic. So that's sort of something mechanical, but it's is something you should know."
],
[
38.4,
"That is, when you do LPM, you should always do the robust standard errors. I should also be aware that the R square is going to be very,"
],
[
47.2,
"very small than one in the LPM model. So unfortunately, because you wouldn't be able to hit all the dots with a single line,"
],
[
53.9,
"almost for sure. So that's something you'd have to think about when you interpret R."
]
],
"lpm-reg": [
[
0.0,
"We can show you an example of how to use LPM to show how a person's characteristics helps determine whether the person survived the Titanic trip."
],
[
9.2,
"So what we're going to do is to have the binary outcomes survive on the left-hand side,"
],
[
13.7,
"and we're going to have a bunch of regressors on the right-hand side, which includes the gender,"
],
[
18.8,
"the class, the age, and the fare of tickets. So let's see the output."
],
[
23.4,
"Now in Python, the output is given by this joint, the big table. So you see clearly the R squared is 0.384,"
],
[
31.3,
"which is not terribly bad. But again, you shouldn't expect a high R squared in a LPM."
],
[
38.2,
"And you can see all the coefficients here."
]
],
"lpm-read": [
[
0.2,
"Let's try to see how to interpret. So first, the coefficient of male is 0.503."
],
[
7.7,
"This tells us the male passenger was 50% less likely to survive than the females if we hold all the other variables constant."
],
[
15.7,
"And we could do the t-test for that value to see whether it's significant or not."
],
[
21.9,
"And you just calculate the minus 5 minus 0, the null hypothesis, that this coefficient equal to 0,"
],
[
27.9,
"divided by the standard error, you're going to get minus 16.8. This basically tells us the p-value is going to be very close to 0."
],
[
35.0,
"So we can very confidently reject the null hypothesis that the coefficient of male equal to 0."
],
[
41.8,
"Also, we can construct a 95% confidence interval, which is going to be the point estimate plus minus 1.96 times the standard error,"
],
[
50.4,
"which is going to be this interval. Now, one thing I want to highlight here is that when you calculate the standard error,"
],
[
57.1,
"here you can see we specify the covariance type as HC1, for exactly the same reason we have mentioned."
],
[
64.2,
"When we do a linear regression model, linear probability model, we should always use a robust covariance."
],
[
73.2,
"All right, so again, you can interpret all the other coefficients. One weird thing is probably you might notice the fare is negatively correlated with the survival rate."
],
[
83.8,
"And so one interpretation is that the fare is probably highly correlated with the class. And so it's very hard to identify the coefficient of fare in this particular setting besides it's not even significant"
]
],
"lpm-pred": [
[
0.2,
"But anyway, the predictions are also going to carry it in the same way. For example,"
],
[
6.2,
"you can predict that a 30-year-old male passenger in third class who paid $30 for the sale is going to have a survival rate,"
],
[
13.8,
"predicted survival rate equals to just plug everything in. You plug a male, which equals to 1,"
],
[
19.9,
"the third class is 3, $30 fare, which is 30, and you're going to get this 0.67,"
],
[
26.1,
"6-7, this particular likelihood of surviving the Titanic."
],
[
31.4,
"But if the same passenger has been a female, we have to change our prediction by shifting the male dummy to 0."
],
[
38.4,
"And the prediction is going to be this number. So if you are a third class male,"
],
[
43.0,
"you're almost unlikely to survive at all. If you have a third class female, you actually have a pretty decent chance of surviving."
],
[
48.5,
"That's the interpretation. And you also see the notice, the difference between this probability, and this probability is exactly 0.503."
],
[
59.9,
"It's going to be the coefficient on the male dummy."
],
[
63.3,
"So this is sort of the property of a linear probability model, which is if you shift,"
],
[
70.7,
"it tells us if we shift a gender from male to female, it's going to increase the survival probability by 50.3%,"
],
[
78.8,
"regardless of all the other variables."
]
],
"lpm-flaw": [
[
0.2,
"Now let's see one particular drawback of the LPM model, which is we can sometimes get a predicted probability greater than 1 or less than 0."
],
[
10.1,
"But in this particular case, when we have a fitted line like this, you actually see some segment of the line is actually above Y equal to 1."
],
[
18.0,
"For example, if you have a two-year-old girl in the first class with $200 tickets,"
],
[
23.1,
"the predicted survival is going to be 1.03, which is greater than 1, which is very difficult to interpret."
],
[
28.7,
"And mathematically speaking, you can understand because it's a linear line that is going to go to the right-hand side,"
],
[
35.4,
"and if it's upward sloping, at some point it's going to be greater than 1."
],
[
40.0,
"So that is going to be a flaw of the LPM."
],
[
43.9,
"So we have to think about whether there are methods to address this problem."
],
[
48.2,
"Unfortunately, they are mostly beyond the scope of this class because they are not going to be linear models anyway."
],
[
53.3,
"But still, I'm going to provide you a brief sketch of the basic ideas. and you can take a look and get some quick intuition."
],
[
61.7,
"And maybe in the future, you're going to use some of those methods in your life and you can learn from other materials or extracts to help you understand those concepts."
]
],
"lpm-logit": [
[
0.2,
"So the classical solution to address that issue is to make a transformation on the Y."
],
[
6.3,
"So instead, we can exploit the shape of a CDF function. The reason we want to link the problem to a CDF function is because we know the CDF function has a very nice property that it lies between 0 and 1 just by its own definition."
],
[
22.4,
"So the idea is to link the CDF function. So there are two ways to address that issue."
],
[
30.1,
"The first one is called the logit model, which is going to use logistic CDF, and the second one is the probit model,"
],
[
35.4,
"which is going to use a normal CDF. So both of the models are going to fit,"
],
[
40.4,
"instead of a linear line from here to here, both of the models are going to fit an S-shaped curve."
],
[
46.9,
"As you can see, a curve like this. So it has a lower limit equal to 0 and an upper limit equals to 1."
],
[
54.7,
"So because it's a curve and it has this very nice S shape, it is going to have the nice property that the predicted outcome is always is going to between 0 and 1."
],
[
66.3,
"This is the property of the CDF function. So what we are going to do in practice is instead of assuming the conditional expectation equals to a linear model,"
],
[
75.7,
"we're going to assume the conditional expectation of Y on X is going to equal to a nonlinear model."
],
[
81.2,
"And the nonlinear function is going to be the CDF function. For the probit case, this is just a CDF function of normal,"
],
[
89.6,
"the standard normal. So it's this function form. In the logit case, we assume the expected value of Y on X is going to follow the so-called logit CDF."
],
[
99.5,
"The logit CDF is 1 over 1 plus exponential to the power minus beta 0 plus beta 1 times X."
],
[
107.2,
"And so that is the logistic CDF. We can verify both of those functions have the best property,"
],
[
112.9,
"and they are always going to be between 0 and 1."
],
[
116.2,
"Now in contrast, the linear probability model is the OLS assumption that conditional expectation of Y on X,"
],
[
122.6,
"it goes to a linear model. Now, the bad thing about the linear model is that if X is big enough,"
],
[
128.0,
"this thing might be either smaller than 0 or greater than 1, which is not going to be the case if we do that CDF transformation."
],
[
135.6,
"So despite this beta 0 plus beta 1 times xi can move from negative infinity to positive infinity,"
],
[
142.0,
"once applied the CDF function, it is going to be between 0 and 1. So the idea is pretty smart."
]
],
"lpm-logit2": [
[
0.0,
"Unfortunately, unlike the nonlinear models we discussed before, which are the nonlinear models really on the X,"
],
[
6.2,
"here they are nonlinear models on the Y variable. So they are pretty difficult and it's hard to estimate."
],
[
12.2,
"It cannot be estimated by OLS, it can be estimated by some other more fancy tools like GMM or MLE."
],
[
21.2,
"Now, the nonlinear structure also makes them hard to interpret. So that is also a drawback compared to LPM."
],
[
28.7,
"But they are still quite easy to estimate using Python and R. It's not going to be easy in Excel."
],
[
35.1,
"And in Python and R, it actually makes the output easier to interpret by reporting not a coefficient,"
],
[
40.8,
"but something called the marginal effect. So what we are going to do is actually take the derivative and interpret the derivative directly instead of the coefficients."
],
[
51.2,
"It's sort of the same idea we have done in the quadratic model. Here we have a non-linearity on Y instead of X."
],
[
58.1,
"Now due to our limited time, we're not going to discuss them further here, but they are going to cover in some very good textbooks like this ISLR textbook and in some past versions of class,"
],
[
69.8,
"they have actually covered the logit and probit model."
],
[
73.2,
"But again, I think it's a useful tool to know for a later class."
],
[
78.8,
"And hopefully, I think what I have talked about, help you build some intuition about the logit and the probit model."
]
],
"lpm-try": [
[
0.0,
"Here are the Titanic passengers again, with survival against the fare."
],
[
4.5,
"The large dots show the share who survived in each fare group."
],
[
9.0,
"That is the conditional probability both models try to follow."
],
[
13.6,
"Move the slider to pick a fare, and read the predicted probability from the linear probability model and from the logit."
],
[
21.7,
"For most fares the two are close."
],
[
24.3,
"Now move to the expensive tickets."
],
[
27.1,
"The line crosses one at about 230 dollars."
],
[
30.4,
"The S-curve bends and stays below one."
],
[
33.9,
"The shaded area on the right is beyond the highest fare in the data."
],
[
38.2,
"Both models are extrapolating there."
]
],
"check-1": [
[
0.5,
"Before moving on, three quick questions to check your understanding."
],
[
4.3,
"Click on answer to see whether you got it and why."
],
[
7.4,
"Nothing here is graded."
]
],
"nl-intro": [
[
0.1,
"In this video, we're going to discuss how to handle non-linearity in a regression model."
],
[
6.5,
"We're going to talk about dummies, interactions, the quadratic regression, working with logs, and finally, an application to estimate a linear demand model versus a constant elasticity demand model."
],
[
19.1,
"So as usual, we're first going to upload all the packages we need. So in addition to the three packages we have used many times,"
],
[
27.7,
"we're also going to use this plotting function in order to help us give a visual sense of how the non-linear non-linearity would help the model fit."
]
],
"nl-dummy": [
[
0.2,
"The first data set I'm going to use is the earning data set. So in the earning data set,"
],
[
5.5,
"I'm going to first give you a quick overview of what the data set looks like."
],
[
11.5,
"Let's start with only gender. So we have talked about if we have a gender dummy on the right-hand side,"
],
[
17.6,
"we put the wage on the left-hand side. In the regression, you just treat the dummy variable just like a normal generic X variable."
],
[
27.8,
"and you're going to use the formula wage on female, and you're going to fit the model and print the estimated outcome."
],
[
35.4,
"So you have a negative coefficient on female."
],
[
38.2,
"So it basically tells us on average female earning is going to be 3.4 dollars per hour lower than the male average earning."
],
[
48.2,
"Now let's switch to other X. For example, if we put the years of education on the right hand side and also get the regression the effects of years of education on wage which is again positive here one year education is going to increase your hourly wage by 1.3 dollars now let's include both X's the the both female and years of education and we are going to have a multiple regression as you have the both female coefficient and years of education uh coefficient"
]
],
"nl-inter": [
[
0.2,
"So whether the year of education is going to increase a bit more for the female,"
],
[
6.4,
"it's going to increase your wage a bit more for female group compared to the male group."
],
[
10.8,
"So to understand that, we want to add the interaction between female and ears."
],
[
17.5,
"So, I mean, the first way to do it is to construct a variable, female years,"
],
[
25.3,
"on your own. The second way is to use the interaction by using the female year of education."
],
[
35.8,
"So both ways actually would work."
],
[
39.5,
"So if we use a new variable, then we have to define that variable first."
],
[
44.4,
"If we don't want to define that variable, we can just use a female colon years of education,"
],
[
49.2,
"which also works,"
],
[
51.1,
"To have this interaction term, female interacting with years of education, which seems not significant. It's pretty small."
],
[
58.4,
"The p-value is 0.29. It's pretty big p-value, so it's not significant. Meaning we think the education return is probably the same for male and same for female."
],
[
68.4,
"So we cannot reject the null hypothesis that the year of education on earning is going to be different for female or male."
]
],
"nl-nomain": [
[
0.2,
"So one other thing we could do is to drop the female dummy, which is something usually we wouldn't like to do,"
],
[
6.1,
"because that tells us there's no direct effect of female on the wage. It's only the interaction effect exists."
],
[
16.7,
"So we could have the female interacted with years of education on the right-hand side, but we don't have the female on the right-hand side,"
],
[
25.4,
"which makes the results very difficult to interpret in some sense. So it's something we don't want to do."
],
[
32.3,
"But here, for illustration purposes, you can also do that. But you can add the interaction term without each of the two elements."
]
],
"nl-quad": [
[
0.2,
"Now let's move on to talk about the quadratic regression. For quadratic regression, we're going to use the California school data,"
],
[
6.9,
"which we have one variable, two variables, the test score, and income. So we want to see how students' household income explains the student's test score."
],
[
15.1,
"We can try a linear regression, which works, but in some sense, we expect there's a non-linear relationship between income and score,"
],
[
24.2,
"because it's relatively easy to increase your score from like 500 to 600. It's going to be very,"
],
[
30.3,
"very difficult to increase your score from like 650 to 660. And we already have a very high score."
],
[
36.3,
"To increase additional score, it's a lot more difficult. So we guess there might be a non-linear relationship."
],
[
42.4,
"So we add, one way is to do an income squared. So in the formula syntax,"
],
[
50.1,
"we could add a quadratic term that just uses np.power of income. So essentially, we raise the income variable to the second power."
],
[
58.8,
"So that's what it means. And you can do that, and you're going to get both the income coefficient and the income squared coefficient."
],
[
66.9,
"But it's hard to interpret directly seeing all those coefficients."
]
],
"nl-quadplot": [
[
0.2,
"So one way we could help us to see how the quadratic model works is to plot the quadratic model in the scatter plot."
],
[
7.6,
"And so what we're going to do here is to plot first the linear fit and then the quadratic fit."
],
[
13.8,
"And then let's see how our model does. You can sort of clearly see from this graph,"
],
[
18.7,
"the green line fits the data a lot better than the yellow line. So we sort of suspect there's a non-linear relationship in the model."
],
[
26.6,
"And it turns out to take a look at the fit, But it is indeed better."
],
[
30.5,
"If you take a look at the R squared, you can also see the R squared here is sort of better than the R squared here."
],
[
37.6,
"So in some sense, adding a quadratic term does improve the model fit."
],
[
42.8,
"Of course, if you want to see that more statistically, in a more statistic, scientific way,"
],
[
49.1,
"you could do a F-test on that quadratic term."
]
],
"nl-logs": [
[
0.2,
"Now another thing you want to say is the regression with logs. So here we're going to use a sales data set."
],
[
7.8,
"So we have advertisements and sales. So basic regression is to regress your sales on your advertising spending."
],
[
16.0,
"If you assume a linear relationship, you get a positive coefficient. That's good. We probably also want to try the level-log model where we have the advertisements in log."
],
[
26.0,
"The point here is that there's a diminishing return of advertising right the initial value of advertising is pretty high and once you advertise a bit more and more uh the additional value of advertising gets more and smaller and smaller and you can do that by fitting a level log model you could also fit a log level model so here you have a log sales on the left hand side and you're advertising on the right hand side so here is the opposite you assume there is a increasing return on advertising right when you're advertising a lot more frequently it's going to be a lot more efficient than you're only advertising periodically so you can try that log level model and finally you can do the log log model so essentially here we assume there's a constant elasticity of advertising and sales that you increase your advertising by a certain percent and you're going to increase your sales by beta one times that that certain shift amount,"
],
[
84.3,
"so you can fit a log-log model as well. So these are four different options."
]
],
"nl-loginc": [
[
0.2,
"Let's go back to the school data of the test score on income. instead of fitting a quadratic term,"
],
[
6.7,
"but another way to explain that relationship in the data is to fit a log model."
],
[
11.7,
"The log model, in some sense, is more preferred than the quadratic model because quadratic model implies the income effect on a score is going to decrease when the income is high enough,"
],
[
25.9,
"which is probably not going to be true, theoretically speaking. So log model wouldn't have that issue."
],
[
31.5,
"So the test score on log income will still imply log income's effect on test score is monotonic."
],
[
38.4,
"So that's probably the advantage of fitting a log model. If you fit a log model,"
],
[
43.0,
"you're going to get, again, a positive coefficient on log income."
],
[
48.0,
"Now, you can also compare that to the R-squared using the quadratic model. You see the R-squared using log model is slightly better than the quadratic model."
],
[
56.7,
"You can also see that visually by plot is the quadratic function, the green line, and the log function."
],
[
63.3,
"the yellow line. To see the advantage of the yellow line over the green line is to say that when the actual income is pretty high,"
],
[
71.5,
"the yellow line is still going to predict that additional income tends to have a positive effect on the test score,"
],
[
78.7,
"while the green line is going to tell you there's going to be a negative effect on the test score,"
],
[
84.2,
"which is probably not so desired."
]
],
"nl-oj": [
[
0.2,
"Finally, let's move on to the orange juice demand. demand. So we load the orange juice data set,"
],
[
5.9,
"which reports the quantity of three different brands and the price of three different brands. So we can try to estimate the linear demand model first by regressing the quantity of brand on the price of the brand."
],
[
18.4,
"For example, let's first estimating the demand for the brand one. We have the quantity on the left-hand side,"
],
[
25.1,
"the price on the right-hand side. We get the coefficient. And we can compute the elasticity of demand if we like."
],
[
32.2,
"So we have learned the elasticity of demand is essentially the percent change in quantity demanded divided by the percent change in price."
],
[
40.3,
"So essentially dQ over Q divided by dP over P. Elasticity is basically dQ partial Q partial P times P over Q."
],
[
50.2,
"Now the partial Q partial P is going to be estimated by our P1 coefficient on P1 over beta 1."
],
[
57.9,
"So we have that estimate parameters p1, and then we have to plug p and q into the data."
],
[
66.7,
"So if we want to get the elasticity at the average price and quantity, we just plug the average price in the data and the average quantity in the data,"
],
[
77.1,
"and then we report the elasticity. So the elasticity at the average price and quantity is going to be minus 2,"
],
[
84.4,
"3.3."
]
],
"nl-ojlog": [
[
0.2,
"Another way to get elasticity, probably a more direct way, is to estimate a constant elasticity demand,"
],
[
6.1,
"that is a log log model, because we know the beta 1 in the log log model is going to directly give us the elasticity estimate."
],
[
13.9,
"So if you try that, that you're going to get elasticity estimates equals to minus 2.9."
],
[
20.1,
"So you might notice elasticity in a constant elasticity demand is going to be different from elasticity assuming a linear demand and then you evaluate elasticity at the average price and quantity."
],
[
32.0,
"And the reason is that the underlying assumptions are different. In the linear demand model, you assume there's a linear relationship between quantity and demand and the price."
],
[
41.4,
"While in the constant elasticity model, you assume the elasticity is constant over all prices and quantities."
],
[
48.7,
"So that explains why we get a different elasticity estimate because the underlying model assumptions when we run the CED versus when we run the linear demand model are intrinsically different."
]
],
"nl-try": [
[
0.0,
"Here are the 420 school districts with three shapes: the line, the quadratic and the log."
],
[
6.1,
"Pick a shape, and move the slider to choose a district income."
],
[
10.8,
"Read the effect of one thousand dollars more income below the chart."
],
[
15.7,
"For the line it is the same 1.9 points everywhere."
],
[
19.8,
"For the quadratic and the log it is large at low incomes and small at high incomes."
],
[
25.3,
"Now go to the far right."
],
[
27.3,
"Past about 45 thousand dollars, the quadratic says more income lowers the score."
],
[
33.4,
"The log never does."
],
[
35.3,
"Only three districts are that rich, so the data say little there: the shape you choose does."
]
],
"check-2": [
[
0.5,
"Before moving on, three quick questions to check your understanding."
],
[
4.3,
"Click on answer to see whether you got it and why."
],
[
7.4,
"Nothing here is graded."
]
],
"cv-goal": [
[
0.0,
"We can now include many X's in the regression, and we can also allow quite complex shapes with power terms, logs, and interactions."
],
[
11.0,
"The question is, which X's and how much curvature should go into a model?"
],
[
17.0,
"The answer depends on the goal. If the goal is to get the causal effect, the focus is on the zero conditional mean assumption."
],
[
26.0,
"We want to avoid omitted variable bias. That takes knowledge of the setting, the judgment, and also understanding the assignment policy."
],
[
39.5,
"But if the goal is prediction, then our main focus is the fit, and that is what we care about."
],
[
46.5,
"But what is the fit? Fit to which data? Is it the data we have, or are the fit to the new cases that we want to predict?"
]
],
"cv-r2": [
[
0.0,
"Take the test scores and let's try to keep adding powers of income, start from a line and then a quadratic and then a cubic all the way to a polynomial of degree 10."
],
[
13.0,
"Now you can try to run the cell."
],
[
15.0,
"What you'll find is that the R-square or the in-sample fit of your model goes up every time you include an additional term."
],
[
25.0,
"It must be so. Another term can only lower the sum of square residuals because OLS could always set the new coefficient to zero."
],
[
36.0,
"So in the data we already have, the most complicated model always going to look the best."
],
[
43.0,
"We know that adjusted R-square can rise first and then stop rising because we add a penalty term."
],
[
51.0,
"But is this the only rescue?"
]
],
"cv-overfit": [
[
0.0,
"The previous finding is called the overfitting issue."
],
[
5.0,
"We choose the coefficients to fit the data we have, but our real goal is not to fit the data"
],
[
11.0,
"we have, but to predict the data we haven't seen yet. The flexible model that chases in-sample fit"
],
[
19.7,
"may start to fit the noise or the error term and to pretend if the noise was the true signal."
],
[
26.6,
"In some sense, as you add more terms, the model started to memorize the data instead of learning"
],
[
35.0,
"the true pattern in the data. Now let's look at this table. We estimate polynomials on 50 random"
],
[
43.2,
"drawn districts and predict the other 370. In the 50, the R-square seems to rise with each"
],
[
51.4,
"additional degree of freedom, but on the new districts out of our estimation sample,"
],
[
57.7,
"you see the quadratic does improve the fit, but the higher degrees are an entire disaster."
],
[
65.2,
"Sometimes you even get a negative R-square, which means the curve would predict even worse"
],
[
72.4,
"that's a plain, simple average."
]
],
"cv-try1": [
[
0.0,
"You can try it yourself. The dark dots are the districts the curve is estimated on, the light dots are the rest."
],
[
8.0,
"Now if you raise the degree of the polynomial with the slider."
],
[
12.0,
"On the right, the blue line is R-squared in the sample. You can see it only goes up."
],
[
18.0,
"The orange line is R-squared on the new districts. It rises a little and then falls off a cliff."
],
[
27.4,
"The curve wiggles to catch a few dots and shoots off where there are no dots."
],
[
33.4,
"You can draw a new sample a few times and try a sample of 25 or 100 districts."
],
[
39.4,
"You can see the smaller the sample, the sooner the overfitting starts."
]
],
"cv-penalty": [
[
0.0,
"How do we guard against overfitting? One way is to penalize complexity. We adjust the R-square, that's exactly that."
],
[
8.0,
"There are two other better measures called AIC and BIC, which sometimes also called the information criteria, do the same, but they have better theoretical support."
],
[
20.0,
"For both, the lower is going to be better, and BIC is going to penalize the extra coefficients even a bit more."
],
[
28.0,
"Python is going to print them in every regression summary, so you can also take a look."
],
[
34.0,
"For the test scores, you can see all three will pick the log model as the best, because it fits as well as the polynomials, but it only has two coefficients."
]
],
"cv-split": [
[
0.0,
"A better approach is to measure so-called out-of-sample performance directly."
],
[
5.1,
"We cannot see the future data, but we can imitate it. We can hold out a random part of our existing data"
],
[
12.5,
"and do not use it for estimation. The part used to estimate is called the training sample. The"
],
[
19.0,
"part had out is called the test sample or the validation sample. Estimate each model using"
],
[
25.6,
"only the data in the training sample. We can then use our estimates to predict the test sample,"
],
[
31.8,
"and we can record the out-of-sample R squared or the mean squared error."
],
[
36.6,
"Now try to run the cell. With only 84 districts held out,"
],
[
40.7,
"you can clearly see the log model would predict the best."
]
],
"cv-kfold": [
[
0.0,
"Now a single split would have two problems. It throws away part of the data for the estimation,"
],
[
5.8,
"and the answer depends on which part you happen to hold out."
],
[
9.4,
"Now cross-validation is a nice way and a smart way to repeat this split."
],
[
15.4,
"The so-called k-fold cross-validation has three steps. First, split the data at random into k"
],
[
22.0,
"blocks, and let's call them folds. For example, we have five folds in this graph. Second, let's"
],
[
28.8,
"leave one fold out, estimate the model on the other four folds, predict the fold we left out,"
],
[
34.0,
"and record the mean squared error. Repeat this for every fold. Third, let's take the average across"
],
[
41.2,
"the fold. Now you can do this for every candidate model and choose the one with the smallest average"
],
[
47.8,
"error. The key idea is simple. Use all the data, but never using the same data to both estimate"
],
[
55.0,
"and test it in the given model."
]
],
"cv-python": [
[
0.0,
"Here is 5-fold cross-validation written out in Python. We shuffle 420 districts once and cut them into 5 folds."
],
[
8.7,
"The function leaves out 1 fold at a time, estimate on the rest, and records the square prediction errors in the left-out fold."
],
[
15.9,
"It returns square root of the average, the cross-validated RMSE."
],
[
21.6,
"Try to run it. The line has the largest error of the reasonable models."
],
[
26.3,
"The quadratic is better, and the log and the degree 4 polynomial are best."
],
[
31.0,
"Degree 8, with highest r-square of all, predicts terribly."
],
[
34.7,
"In one fold, this curve shoots off for the richest districts."
],
[
38.5,
"Between two models that predict equally well, we usually want to take the simpler one, which is the log model."
]
],
"cv-try2": [
[
0.0,
"Walk through the five folds yourself. Pick a model, then press next fold. The orange circles are the districts left out in this round. The blue dots are the ones used to estimate the curve. The table records the error in each fold, and the bars on the right compare the models. Try the degree 8 polynomial and watch the round where the richest districts are left out."
]
],
"cv-select": [
[
0.0,
"Finally, what if you have many candidate X's? The recipe is always the same. Find a set of promising candidate models and pick the one with the best predictive performance using the adjusted R-squared AIC or BIC, or better, the error term on the held-out data."
],
[
18.3,
"The best subset selection fits every possible combination of X, 2 to the power P models. With 20 X's, this is over a million regressions to run."
],
[
27.3,
"So we have two simplification methods. The first is called forward stepwise selection, which would add X one at a time. Each time we only add the one that helps the most."
],
[
38.3,
"Then it can test far fewer models and it's usually come quite close to the best subset selection."
],
[
47.3,
"Now, newer statistic methods such as lasso or random forest would scale to very many Xs."
],
[
55.3,
"Now they are beyond the scope of this course, but they are built on the very ideas you already know now."
],
[
61.3,
"And there's no single best model for every problem. Cross validation would tell us which one works best for your particular problem."
]
],
"check-3": [
[
0.5,
"Before moving on, three quick questions to check your understanding."
],
[
4.3,
"Click on answer to see whether you got it and why."
],
[
7.4,
"Nothing here is graded."
]
],
"summary": [
[
0.0,
"Let's wrap up."
],
[
1.1,
"When Y is zero or one, OLS becomes the linear probability model."
],
[
5.9,
"A coefficient is a change in the probability that Y equals one."
],
[
11.2,
"Always use robust standard errors, and remember that predictions can fall outside zero and one."
],
[
18.3,
"For nonlinear shapes, add interactions, squares and logs in the formula, and read the effect off the curve."
],
[
25.8,
"Compare R squared only between models with the same Y."
],
[
30.0,
"To choose a model for prediction, do not trust the in-sample fit."
],
[
34.6,
"Measure the error on data the model has not seen, with a test sample or with k-fold cross-validation, and pick the smallest."
]
],
"next": [
[
0.5,
"That's it for this module. If you want to keep the code, open the practice notebook."
]
]
};
