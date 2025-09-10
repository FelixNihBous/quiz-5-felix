"use client"

import React from 'react';
import { Form, Input, DatePicker, Radio, Select, Button, message } from 'antd';

const { Option } = Select;

const App = () => {
  const onFinish = (values) => {
    console.log('Form data:', values);
    message.success('Registration successful!');
  };

  return (
    <div style={{ padding: '50px', maxWidth: '600px', margin: 'auto', backgroundColor: 'white', color: 'black' }}>
      <h1>Student Registration Form</h1>
      <Form
        name="student_registration"
        onFinish={onFinish}
        layout="vertical"
      >
        {/* Full Name */}
        <Form.Item
          name="fullName"
          label="Full Name"
          rules={[{ required: true, message: 'Please enter your full name!' }]}
        >
          <Input />
        </Form.Item>

        {/* Email */}
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter your email address!' },
            { type: 'email', message: 'The input is not a valid email!' },
          ]}
        >
          <Input />
        </Form.Item>

        {/* Date of Birth */}
        <Form.Item
          name="dateOfBirth"
          label="Date of Birth"
          rules={[{ required: true, message: 'Please select your date of birth!' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        {/* Gender */}
        <Form.Item
          name="gender"
          label="Gender"
          rules={[{ required: true, message: 'Please select your gender!' }]}
        >
          <Radio.Group>
            <Radio value="male">Male</Radio>
            <Radio value="female">Female</Radio>
          </Radio.Group>
        </Form.Item>

        {/* Grade */}
        <Form.Item
          name="grade"
          label="Grade"
          rules={[{ required: true, message: 'Please select your grade!' }]}
        >
          <Select placeholder="Select your grade">
            <Option value="X">X</Option>
            <Option value="XI">XI</Option>
            <Option value="XII">XII</Option>
          </Select>
        </Form.Item>

        {/* Extracurricular Activity */}
        <Form.Item
          name="extracurricular"
          label="Extracurricular Activity"
          rules={[{ required: true, message: 'Please select an extracurricular activity!' }]}
        >
          <Select placeholder="Select an activity">
            <Option value="basketball">Basketball</Option>
            <Option value="futsal">Futsal</Option>
            <Option value="music">Music</Option>
            <Option value="flag_raising">Flag Raising Team</Option>
          </Select>
        </Form.Item>

        {/* Register Button */}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default App;