//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_AddNewUserPage{

    // Following are the Locators for User Page
    email = 'input[data-placeholder="Email"]'
    
    mobilenumber = 'input[type="tel"]'

    firstname = 'input[data-placeholder="First Name"]'

    lastname = 'input[data-placeholder="Last Name"]'

    zidcode = 'input[data-placeholder="Zipcode"]'

    employer = 'input[data-placeholder="Employer"]'

    credentials_dropdown = 'mat-select[formcontrolname="credentials"]'

    selectcredential= '//span[contains(text(),"'
    
    selectcredential1= '")]'

    title_dropdown = 'mat-select[formcontrolname="title"]'

    selecttitle = '//span[text()=" Physician "]'

    state_dropdown = 'mat-select[formcontrolname="stateId"]'

    selectstate= '//span[contains(text(),"'
    
    selectstate1= '")]'

    country_dropdown = 'mat-select[formcontrolname="countryId"]'
    
    usertype_dropdown = 'mat-select[formcontrolname="userType"]'

    selectusertype= '//span[contains(text(),"'
    
    selectusertype1= '")]'

    endtag= '")]'

    select_Allstatus_ = '//mat-option[1]/span'

    select_Activestatus_ = '//mat-option[2]/span'

    select_Inactivestatus_ = '//mat-option[3]/span'

    countrySelector = '.country-selector-flag'

    selectCountry = '//div/button[3]'

    create_btn= '//span[contains(text(),"Create")]'

    update_btn= '//span[contains(text(),"Update")]'

    close_btn= '//span[contains(text(),"Close")]'

    isSpecialist = 'input[type="checkbox"]'

    deaNumber = 'input[data-placeholder="DEA Number"]'

    npiNumber = 'input[data-placeholder="NPI Number"]'
    
    specialty = 'input[data-placeholder="Specialty"]'

    selectSpecialty = '//span[text()=" Cardiology "]'
    
    practiceGroup = 'input[data-placeholder="Practice Group"]'

    licensedState = 'mat-select[placeholder="Licensed States"]'

    licensedNumber = 'input[data-placeholder="Alaska License Number"]'

    tabs = '.cdk-overlay-container'

    save = '//span[text()=" Save "]'

    //

    //Function for Navigating to Veedoc Url
    AddNewUser(email, number, fname, lname, zip, emp, cred, title, state, utype){

        action.SetText(this.email, email)

         action.SetText(this.mobilenumber, number)
        action.SetText(this.firstname, fname)
        action.SetText(this.lastname, lname)
        action.SetText(this.zidcode, zip)
        action.SetText(this.employer, emp)

        action.ClickElement(this.credentials_dropdown)

        const setcredentials = this.selectcredential + cred + this.selectcredential1
        action.ClickElementBy_Xpath(setcredentials)

        action.ClickElement(this.title_dropdown)

        // const settitle = this.selecttitle + title + this.selecttitle1
        // action.ClickonFirstName(settitle)

        action.ClickElementBy_Xpath(this.selecttitle)

        action.ClickElement(this.state_dropdown)

        const setstate = this.selectstate + state + this.selectstate1
        action.ClickElementBy_Xpath(setstate)

        action.ClickElement(this.usertype_dropdown)

        const setusertype = this.selectusertype + utype + this.selectusertype1
        action.ClickElementBy_Xpath(setusertype)

        action.ForceEnableElement(this.isSpecialist)
        action.wait()
        

        action.ClickElementBy_Xpath(this.create_btn)

        
       // action.TabClick(this.tabs)

       // cy.focused().click();
       // action.ClickElementBy_Xpath(this.save)

        action.wait()




    }

//Function for Add Aditional User Info
    AddadditionalUserInfo(dea, npi, pgroup, state, licensenumber){

        action.SetText(this.deaNumber,dea)

        action.SetText(this.npiNumber, npi)

        action.ClickElement(this.specialty)

        action.ClickElementBy_Xpath(this.selectSpecialty)

        action.SetText(this.practiceGroup , pgroup)

        action.ClickElement(this.licensedState)

        const setlicesnsedstate = this.selectstate + state + this.selectstate1
        action.ClickElementBy_Xpath(setlicesnsedstate)

        action.SetText(this.licensedNumber , licensenumber)
        cy.get('body').click()
        cy.get('body').click()
        cy.get('body').click()

        action.wait()

        action.ClickElementBy_Xpath(this.save)

        action.wait()
   

    }
//Function for Updating User
UpdateUser(emp)
    
{

    action.ClearText(this.employer)
    action.SetText(this.employer, emp)

    action.ClickElementBy_Xpath(this.update_btn)
    action.wait()
}
    }


