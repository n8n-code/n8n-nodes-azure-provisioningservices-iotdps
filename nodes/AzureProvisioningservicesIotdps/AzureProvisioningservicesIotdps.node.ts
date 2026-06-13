import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureProvisioningservicesIotdps implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Provisioningservices Iotdps',
                name: 'N8nDevAzureProvisioningservicesIotdps',
                icon: { light: 'file:./azure-provisioningservices-iotdps.png', dark: 'file:./azure-provisioningservices-iotdps.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure IoT Hub Device Provisioning Service API',
                defaults: { name: 'Azure Provisioningservices Iotdps' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureProvisioningservicesIotdpsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
