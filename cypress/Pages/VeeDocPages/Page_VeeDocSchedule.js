//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_SchedulePage{


    // Following are the Locators for Schedule Page
    inpatientSchedule_tab = '//div[contains(text(),"Inpatient")]'

    outpatientSchedule_tab = '//div[contains(text(),"Outpatient")]'

    daysOff_tab = '//div[contains(text(),"Days Off")]'

    dateSelection = '//span[contains(text(),"17")]'

    mobileNumber_Countryselection = '//*[@id="ngx-mat-intl-tel-input-1"]/div/button'

    selectcountry = '//*[@id="mat-menu-panel-1"]/div/button[3]'

    cellNumber = '#mat-input-13'

    create_btn = '//span[contains(text(),"Create")]'

    close_btn = '//span[contains(text(),"Close")]'
//

    //Function for Get Current Date 
    GetCurrentDate(){

    let today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    var yyyy = today.getFullYear();
    
    //today = mm + '/' + dd + '/' + yyyy;
    today = mm;
    document.write(today);

    Path1 = '//span[contains(text(),'
    
    Path2 = '"' +today + '")]'

    selectDate = Path1 + Path2;

    action.ClickElement(selectDate)

    }


}