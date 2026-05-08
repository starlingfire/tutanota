// This is an automatically generated file, please do not edit by hand!
		
import { TypeRef } from "../../meta/TypeRef.js"


export type CustomerAccountPosting = {
	_type: TypeRef<CustomerAccountPosting>;
	_original?: CustomerAccountPosting

	_id: Id;
	type: NumberString;
	valueDate: Date;
	invoiceNumber: null | string;
	amount: NumberString;
}
export type CustomerAccountReturn = {
	_type: TypeRef<CustomerAccountReturn>;
	_errors: Object;
	_original?: CustomerAccountReturn

	_format: NumberString;
	_ownerGroup: null | Id;
	_ownerPublicEncSessionKey: null | Uint8Array;
	outstandingBookingsPrice: NumberString;
	balance: NumberString;
	_publicCryptoProtocolVersion: null | NumberString;

	postings: CustomerAccountPosting[];
}
