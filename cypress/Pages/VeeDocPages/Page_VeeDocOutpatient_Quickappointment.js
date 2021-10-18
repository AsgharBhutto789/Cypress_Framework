//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_QuickAppointment{


    firstName = 'input[formcontrolname="firstName"]'

    lastName = 'input[formcontrolname="lastName"]'

    email = 'input[formcontrolname="email"]'

    reason = 'textarea[formcontrolname="reason"]'

    mobileNumber_Countryselection = '.country-selector-code'

    selectcountry = '.flag PK'

    cellNumber = 'input[type="tel"]'

    create_btn = '//span[contains(text(),"Create")]'

    close_btn = '//span[contains(text(),"Close")]'


    AddQuickAppointment(){
        action.wait()
        action.ClickElement(this.endpoints_menu)
        //action.locateby_xpath(this.logoutpage_btn)
    
        }
    


}
