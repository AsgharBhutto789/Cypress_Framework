import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_AddAppointment
{
    addAppointment_btn = '//span[text()=" Add Appointment "]'
    newAppointment_btn = '//span[text()=" New "]'
    selectPartnerSite = '//mat-select[@role = "combobox" and contains(@placeholder, "Select Partner Site")] '
    hospital = '//span[text()=" AAH Hospital"]'
    selectFacility = '//*[contains(@placeholder, "Select Facility")]'
    facilityName = '//span[text()=" AA Facility"]'
    selectSpecialty = '//*[contains(@placeholder, "Select Specialty")]'
    specialtyName = '//span[text()=" Behavioral Health/Psychiatry"]'
    selectSpecialist = '//*[contains(@placeholder, "Select Specialist")]'
    specialtistyName = '//span[text()="Asghar Bhutto"]'
    availableTimeSlot = '//*[contains(@placeholder, "Please Select One")]'
    selectOneTimeSlot = '//span[contains(text(),"10:30 PM - 11:00 PM")]'
    next = '//span[contains(text(), " Next")]'
    MRN = '//input[@aria-required = "true" and contains(@data-placeholder, "MRN")]'
    sex_radiobtn = '//*[@value="male"]'
    lastName = '//input[@formcontrolname= "lastName"]'
    firstName = '//input[@formcontrolname= "firstName"]'
    dob = '//input[@formcontrolname= "dob"]'
    dobDate = '//div[text()=" 1 "]'    
    email = '//input[@formcontrolname= "email"]'
    mobileCode = '//span[@class="country-selector-flag flag US"]'
    selectCCode ='//*[@class = "label-wrapper" and contains(text(), "Pakistan")]'
    insertNumber = '//input[@type= "tel"]'
    reason = '//input[@formcontrolname= "reason"]'
    save = '//span[contains(text(), "Save")]'


    // navigate(url){
    // cy.visit(url)

    // function for Add appointment button
    addAppointment()
    {
      action.ClickElementBy_Xpath(this.addAppointment_btn)
      action.wait()
    }

    // function for Add new appointment button
    newAppointment()
    {
      action.ClickElementBy_Xpath(this.newAppointment_btn)
      action.wait()

    }
 // function for Schedule 
 selectPatnerSiteAndFacility()
    {
    action.SelectDropDownValueWithXpath(this.selectPartnerSite, this.hospital)
    action.wait()
    action.SelectDropDownValueWithXpath(this.selectFacility, this.facilityName)
    action.wait()
    action.SelectDropDownValueWithXpath(this.selectSpecialty, this.specialtyName)
    action.wait()
    action.SelectDropDownValueWithXpath(this.selectSpecialist, this.specialtistyName)
    action.wait()
    action.SelectDropDownValueWithXpath(this.availableTimeSlot, this.selectOneTimeSlot)
    action.wait()
    action.ClickElementBy_Xpath(this.next)
    action.wait()
}
// function for Patient Information 
patientInformation(mrn_number, lName, fName, mNum, eemail, reason)
{
action.SetTextBy_Xpath(this.MRN, mrn_number)
action.wait()
action.ForceEnableElementBy_Xpath(this.sex_radiobtn)
action.wait()
action.SetTextBy_Xpath(this.lastName, lName)
action.wait()
action.SetTextBy_Xpath(this.firstName, fName)
action.wait()
action.SelectDropDownValueWithXpath(this.dob,this.dobDate)
action.wait()
action.SelectmultipleForceDropDownValueWithXpath(this.mobileCode, this.selectCCode)
action.wait()
action.SetTextBy_Xpath(this.insertNumber, mNum)
action.wait()
action.SetTextBy_Xpath(this.email, eemail)
action.wait()
action.SetTextBy_Xpath(this.reason, reason)
action.wait()
action.ClickElementBy_Xpath(this.save)
action.wait()
}
}
