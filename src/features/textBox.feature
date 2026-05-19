#Feature: is the etire flow with its own main tag
#Scenario: Tdentifies only a test case, if there are more test cases, a new Scenario is added 
@text_box @R1
Feature: Text Box validation form
    #As a user 
    #I want to input my personal data to the form

Background: Navigate to the wep page
Given that the user get in to the main page

@sc001_happy_path_text_box @R1
Scenario: Succesful send of valid data
And Select the Text box option
When I fill the field "nombre" with the text "Miguel Angel"
And I fill the field "email" with the text "miguelbarts@gmail.com"
And I click the Enviar button
Then The form should be validated with the message "Datos enviado correctamente"

    