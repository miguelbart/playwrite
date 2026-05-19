#Feature: is the etire flow with its own main tag
#Scenario: Identifies only a test case, if there are more test cases, a new Scenario is added 
@text_box @R1
Feature: Form flow validation
    #As a user 
    #I want to input my personal data to the form

Background: Navigate to the wep page
Given that the user get into the main page

@sc002_happy_path_practice_form @R1
Scenario: Succesful send of valid data to the form
And Select the Practice Form option

When I fill the field "First Name" with the following text "Miguel"
And I fill the field "Last Name" with the following text "Barragan"
And I fill the field "Email" with the following text "miguelbarts@gmail.com"
And I fill the field "Mobile" with the following text "3001234567"
And I select the Gender with the following option "Male"
And I fill the field "Date of Birth" with the following date "10061990"
And I select the State with the following option "Arequipa"
And I fill the field "Subject" with the following text "Texto de prueba"
And I select the Hobbies with the following option "Sports"
#And I select the Hobbies with the following option "Reading"
#And I select the Hobbies with the following option "Music"
And I fill the field "Address" with the following text "Texto de prueba para el campo dirección"
And I click the Submit button
Then The form should be validated with the following message "Formulario enviado correctamente"

    