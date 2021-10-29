import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_AddAppointment
{
    addAppointment_btn = '//span[contains(text(), " Add Appointment ")]'
    newAppointment_btn = '//span[contains(text(), "New")]'
    sPartnerSite = '//mat-select[@role = "combobox" and contains(@placeholder, "Select Partner Site")] '
    hospital = '//span[contains(text(),"AAH Hospital")]'
    selectFacility = '//*[contains(@placeholder, "Select Facility")]'
    facilityName = '//span[contains(text()," AA Facility")]'
    selectSpecialty = '//*[contains(@placeholder, "Select Specialty")]'
    specialtyName = '//span[contains(text(),"Behavioral Health/Psychiatry")]'
    selectSpecialist = '//*[contains(@placeholder, "Select Specialist")]'
    specialtistyName = '//span[contains(text(),"QA guy")]'
    availableTimeSlot = '//*[contains(@placeholder, "Please Select One")]'
    selectOneTimeSlot = '//span[contains(text(),"10:30 PM - 11:00 PM")]'
    next = '//span[contains(text(), " Next")]'
    MRN_field = '//input[@aria-required = "true" and contains(@data-placeholder, "MRN")]'
    sex_radiobtn = '//*[@value="male"]'
    lastName_field = '//input[@formcontrolname= "lastName"]'
    firstName_field = '//input[@formcontrolname= "firstName"]'
    dob_field = '//input[@formcontrolname= "dob"]'
    dobDate_feild = '//div[contains(text(),"27")]'
    email_field = '//input[@formcontrolname= "email"]'
    mobileCCode_field = '//span[@class="country-selector-flag flag US"]'
    selectCCode_field ='//*[@class = "label-wrapper" and contains(text(), "Pakistan")]'
    insertNumber_field = '//input[@type= "tel"]'
    reason_field = '//input[@formcontrolname= "reason"]'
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
    newAppointmentSchedule()
    {
    action.SelectDropDownValueWithXpath(this.sPartnerSite, this.hospital)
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
patientInformation(MRN_number,LastName,FirstName,MNum,Email,Reason)
{
action.SetTextBy_Xpath(this.MRN_field, MRN_number)
action.wait()
action.ForceEnableElementBy_Xpath(this.sex_radiobtn)
action.wait()
action.SetTextBy_Xpath(this.lastName_field, LastName)
action.wait()
action.SetTextBy_Xpath(this.firstName_field, FirstName)
action.wait()
action.SelectDropDownValueWithXpath(this.dob_field,this.dobDate_feild)
action.wait()
action.SelectmultipleForceDropDownValueWithXpath(this.mobileCCode_field, this.selectCCode_field)
action.wait()
action.SetTextBy_Xpath(this.insertNumber_field, MNum)
action.wait()
action.SetTextBy_Xpath(this.email_field, Email)
action.wait()
action.SetTextBy_Xpath(this.reason_field, Reason)
action.wait()
action.ClickElementBy_Xpath(this.save)
action.wait()
}
    

}
