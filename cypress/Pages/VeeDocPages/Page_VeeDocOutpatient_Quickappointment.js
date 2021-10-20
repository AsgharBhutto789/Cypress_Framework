//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_QuickAppointmentPage{


    firstName = 'input[formcontrolname="firstName"]'

    lastName = 'input[formcontrolname="lastName"]'

    email = 'input[formcontrolname="email"]'

    reason = 'textarea[formcontrolname="reason"]'

    mobileNumber_Countryselection = '.country-selector-code'

    selectcountry = '//div/button[3]/div[2]'

    cellNumber = 'input[type="tel"]'

    create_btn = '//span[contains(text(),"Create")]'

    close_btn = '//span[contains(text(),"Close")]'


    AddQuickAppointment(fname, lname, email, number, reason){
        action.wait()
        action.SetText(this.firstName, fname)
        action.SetText(this.lastName, lname)
        action.SetText(this.email, email)
        action.ClickElement(this.mobileNumber_Countryselection)
        action.ClickElementBy_Xpath(this.selectcountry)
        action.SetText(this.cellNumber, number)

        action.SetText(this.reason, reason)
        
        action.ClickElementBy_Xpath(this.create_btn)
    
        }
    


}
